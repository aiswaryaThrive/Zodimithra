<?php

namespace App\Http\Controllers;

use App\Models\Content;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Yajra\DataTables\DataTables;

class ContentController extends Controller 
{
    public function index(Request $request)
    {
        if ($request->ajax()) {
            $contents = Content::with('user', 'tags')->select('contents.*');
    
            return DataTables::of($contents)
                // Content column (thumbnail + title + description)
                ->addColumn('content', function ($row) {
                    $thumbnail = $row->thumbnail
                        ? asset('storage/' . $row->thumbnail)
                        : asset('assets/images/users/widget-table-pic1.jpg');
    
                    $title = $row->title ?? 'N/A';
                    $description = $row->description ?? 'N/A';
    
                    return '
                        <div class="d-flex no-block align-items-center">
                            <div class="me-3">
                                <img src="' . $thumbnail . '" alt="thumbnail" class="rounded-circle" width="45" height="45" />
                            </div>
                            <div>
                                <h5 class="text-dark mb-0 font-16 font-weight-medium">' . e($title) . '</h5>
                                <p class="text-muted font-14 mb-0">' . e($description) . '</p>
                            </div>
                        </div>
                    ';
                })
    
                // Tags column (max 3 circles + "+N")
                ->addColumn('tags', function ($row) {
                    if ($row->tags->isEmpty()) {
                        return '<span class="text-muted">No tags</span>';
                    }
    
                    $colors = ['primary','success','danger','warning','info','secondary','dark'];
                    $html = '<div class="d-flex">';
    
                    $tags = $row->tags->take(3); // only 3
                    foreach ($tags as $tag) {
                        $letter = strtoupper(substr($tag->name, 0, 1));
                        $color = $colors[crc32($tag->name) % count($colors)];
    
                        $html .= '
                            <span class="btn btn-' . $color . ' rounded-circle btn-circle font-12 me-1" 
                                  data-bs-toggle="tooltip" title="' . e($tag->name) . '">'
                                  . $letter . '
                            </span>';
                    }
    
                    // If more than 3, add "+N"
                    if ($row->tags->count() > 3) {
                        $extra = $row->tags->count() - 3;
                        $html .= '
                            <span class="btn btn-dark rounded-circle btn-circle font-12 me-1" 
                                  data-bs-toggle="tooltip" title="+' . $extra . ' more">'
                                  . '+' . $extra . '
                            </span>';
                    }
    
                    $html .= '</div>';
                    return $html;
                })
    
                // Status column (dot icon)
                ->addColumn('status', function ($row) {
                    $color = $row->status === 'published' ? 'success' : 'danger';
                    $title = ucfirst($row->status);
                    return '<i class="fa fa-circle text-' . $color . ' font-12" 
                                data-bs-toggle="tooltip" title="' . $title . '"></i>';
                })
    
                // Author full name
                ->addColumn('author', function ($row) {
                    return $row->user ? e($row->user->name) : '<span class="text-muted">N/A</span>';
                })
    
                // Actions
                ->addColumn('actions', function ($row) {
                    return '
                        <a href="' . route('contents.edit', $row->id) . '" class="btn btn-sm btn-warning">Edit</a>
                        <form action="' . route('contents.destroy', $row->id) . '" method="POST" style="display:inline-block;">
                            ' . csrf_field() . '
                            ' . method_field('DELETE') . '
                            <button class="btn btn-sm btn-danger" onclick="return confirm(\'Are you sure?\')">Delete</button>
                        </form>
                    ';
                })
    
                ->rawColumns(['content','tags','status','author','actions'])
                ->make(true);
        }
    
        return view('admin.contents.index');
    }
    
    


    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $tags = Tag::where('status', 'active')->get();
        $users = User::all(); 
        return view('admin.contents.create', compact('tags', 'users'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'user_id'     => 'required|exists:users,id',
            'type'        => 'required|in:blog,article,video',
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'status'      => 'required|in:draft,published',
            'tags'        => 'array',
            'tags.*'      => 'exists:tags,id',
            'file_url'    => 'nullable|file|mimes:jpg,jpeg,png,gif,mp4,mov,avi,pdf|max:20480', // 20MB
        ]);
    
        $data = $request->only([
            'user_id',
            'type',
            'title',
            'description',
            'thumbnail',
            'is_paid',
            'price',
            'slug',
            'status'
        ]);

        if($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('thumbnails', 'public');
        }
    
        if ($request->hasFile('file_url')) {
            $data['file_url'] = $request->file('file_url')->store('contents', 'public');
        }
    
        $content = Content::create($data);
    
        if ($request->has('tags')) {
            $content->tags()->sync($request->tags);
        }
    
        return redirect()->route('contents.index')
            ->with('success', 'Content created successfully.');
    }
    

    /**
     * Display the specified resource.
     */
    public function show(Content $content)
    {
        $content->load('user', 'tags');
        return view('admin.contents.show', compact('content'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $content = Content::with('tags')->findOrFail($id);
    
        $users = User::all();
        $allTags = Tag::where('status', 'active')->get(); 
        $selectedTags = $content->tags->pluck('id')->toArray();
    
        return view('admin.contents.edit', compact('content', 'allTags', 'selectedTags', 'users'));
    }
    

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Content $content)
    {
        info($request->all());
    
        $data = $request->only([
            'user_id',
            'type',
            'title',
            'description',
            'status',
            'is_paid',
            'price',
            'slug',
            'thumbnail'
        ]);
    

        if($request->hasFile('thumbnail')) {
            if ($content->thumbnail && Storage::disk('public')->exists($content->thumbnail)) {
                Storage::disk('public')->delete($content->thumbnail);
            }
    
            $data['thumbnail'] = $request->file('thumbnail')->store('thumbnails', 'public');
        }


        if ($request->hasFile('file_url')) {

            if ($content->file_url && Storage::disk('public')->exists($content->file_url)) {
                Storage::disk('public')->delete($content->file_url);
            }
    
            $data['file_url'] = $request->file('file_url')->store('contents', 'public');
        }
    

        $content->update($data);
    

        if ($request->has('tags')) {
            $content->tags()->sync($request->tags);
        }
    
        return redirect()->route('contents.index')
            ->with('success', 'Content updated successfully.');
    }
    
    
    

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        info($id);
        $content=Content::find($id);
        if ($content->file_url && Storage::disk('public')->exists($content->file_url)) {
            Storage::disk('public')->delete($content->file_url);
        }
        $content->delete();

        return redirect()->route('contents.index')
            ->with('success', 'Content deleted successfully.');
    }
}
