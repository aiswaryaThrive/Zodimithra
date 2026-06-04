<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Http\Resources\CustomerResource;
use App\Models\Astrologer;
use App\Models\ChatRequest;
use App\Models\Customer;
use App\Models\Conversation;
use App\Models\ChatSession;
use App\Models\Task;
use DateTime;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse; // Import JsonResponse
use Illuminate\Support\Facades\Auth;
use App\Traits\AstrologyTrait;

class CustomerController extends Controller
{
    /**
     * Store a new rating for an astrologer.
     * This version allows a customer to rate an astrologer multiple times.
     */
    public function storeAstrologerRating(Request $request, Astrologer $astrologer): JsonResponse
    {
        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'review' => 'nullable|string|max:2000',
        ]);

        $user = auth()->user();

        // Ensure the user is a customer
        if (!$user->isCustomer()) {
            // Return a 403 Forbidden JSON response
            return response()->json([
                'message' => 'Forbidden. Only customers can leave reviews.'
            ], 403);
        }

        // --- CHOOSE ONE OF THE LOGIC BLOCKS BELOW ---

        // LOGIC 2: To allow a customer to rate only ONCE (updates existing rating)
        $rating = $astrologer->ratings()->updateOrCreate(
            [
                'customer_user_id' => $user->id,
            ],
            [
                'rating' => $request->rating,
                'review' => $request->review,
            ]
        );

        // Return a 201 Created JSON response with the new rating data
        return response()->json([
            'message' => 'Thank you! Your review has been submitted.',
            'data' => $rating
        ], 201);
    }


    public function getTasks(Request $request)
    {
        if ($request->user()->hasRole('Customer')) {
    
            $customer = Customer::where('user_id', $request->user()->id)->firstOrFail();
    
            info($customer);
            return response([
                'tasks' => $customer->tasks()->get()
            ]);
            
        }
    
        if (!$request->customer_id) {
            return response()->json([
                'message' => 'customer_id is required for astrologers'
            ], 422);
        }
    
        $tasks = Task::where('customer_id', $request->customer_id)->get();
    
        return response([
            'tasks' => $tasks
        ]);
    }
    
    public function updateTaskStatus(Request $request, $taskId)
    {
        $task = Task::findOrFail($taskId);

        if ($task->customer_id !== $request->user()->customer->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $task->update(['status' => 'completed']);

        return response()->json(['message' => 'Task marked as completed', 'task' => $task]);
    }


    public function getAstrologers()
    {
        $astrologers = Astrologer::with('user', 'specializations')->get();

        return response()->json($astrologers);
    }

    public function getOnlineAstrologers()
    {
        $astrologers = Astrologer::with('user', 'specializations')
            ->whereHas('user', function ($query) {
                $query->where('availability_status', 'online');
            })
            ->get();

        return response()->json($astrologers);
    }

public function getZodiacInfo(Request $request)
{
    $dob = $request->query('dob');

    $sign = $this->getZodiacSign($dob);
 $descriptions = [
    'Aries' => 'Aries - the Flying Ram
Guided by the story of the Golden Fleece, an Aries is ready to be the hero of the day, fly away and carry many endangered, powerless people on their back. The power of the ram is carried on his back, for he is the gold itself, shiny and attractive to those ready for betrayal.',

    'Taurus' => 'Taurus - the Steadfast Bull
Steadfast and resilient, a Taurus embraces life with patience and determination, holding onto their goals with unwavering strength. Like the mighty bull, they stand firm through challenges, carrying the weight of responsibility with grace and enduring charm.',

    'Gemini' => 'Gemini - the Twin Spirits
Curious and versatile, a Gemini dances between ideas and connections, exploring worlds of knowledge and creativity. With twin energy, they communicate with wit and agility, bridging hearts and minds while leaving a trail of lively conversation and infectious laughter.',

    'Cancer' => 'Cancer - the Nurturing Crab
Sensitive and protective, a Cancer carries the world in their heart, offering care to those around them. Their intuition guides them through life, shielding loved ones from harm and embracing emotional depth, creating a safe harbor where compassion and understanding thrive.',

    'Leo' => 'Leo - the Majestic Lion
Radiant and commanding, a Leo steps into the spotlight with confidence and pride. Their energy inspires others, leading with courage and generosity. Like the regal lion, they carry warmth and creativity wherever they go, drawing admiration while fiercely protecting what they love.',

    'Virgo' => 'Virgo - the Thoughtful Maiden
Meticulous and wise, a Virgo observes the world with clarity and precision. Every detail matters, and they offer guidance and assistance to those around them. Their analytical mind and practical heart merge, creating harmony and improvement in everything they touch, leaving a positive mark.',

    'Libra' => 'Libra - the Harmonious Scales
Balanced and graceful, a Libra seeks fairness and beauty in all aspects of life. They navigate relationships and decisions with diplomacy and charm, bringing harmony wherever they go. Their presence fosters peace, connecting people with tact and elegance while striving for equilibrium in every situation.',

    'Scorpio' => 'Scorpio - the Fearless Scorpion
Intense and magnetic, a Scorpio dives deep into the hidden truths of life. With passion and determination, they transform challenges into power, uncovering mysteries and connecting deeply with others. Their presence is felt profoundly, leaving an imprint of insight, resilience, and fierce loyalty.',

    'Sagittarius' => 'Sagittarius - the Bold Archer
Adventurous and free-spirited, a Sagittarius aims their arrow toward exploration and understanding. With philosophical insight and boundless energy, they traverse life seeking truth and wisdom, inspiring others to embrace freedom and curiosity while spreading optimism and joy across their journey.',

    'Capricorn' => 'Capricorn - the Mountain Goat
Ambitious and disciplined, a Capricorn climbs steadily toward their goals, overcoming obstacles with patience and perseverance. Their determination is unwavering, and their practicality ensures success. Like the mountain goat, they ascend heights others may fear, leaving a legacy of achievement and respect.',

    'Aquarius' => 'Aquarius - the Visionary Water Bearer
Innovative and independent, an Aquarius brings fresh ideas and perspectives to the world. They challenge norms with intelligence and creativity, inspiring progress and reform. With a forward-thinking mind and compassionate heart, they influence change, encouraging humanity to embrace freedom and innovation.',

    'Pisces' => 'Pisces - the Dreaming Fish
Imaginative and empathetic, a Pisces flows through life guided by intuition and compassion. They feel the emotions of the world deeply, creating art, comfort, and understanding wherever they go. Their sensitivity and vision connect hearts and minds, leaving a gentle and profound impact on those they encounter.'
];

    return response()->json([
        'sign' => $sign,
        'description' => $descriptions[$sign] ?? 'No description found.'
    ]);
    }

    use AstrologyTrait;

    public function getSavedContent(Request $request)
    {
        $saved = $request->user()->savedContents()->with('user')->get();
        return response()->json($saved);
    }

//     public function updateProfile(Request $request)
//     {
//         $user = Auth::user();
    
//         // Log incoming request
//         info($request->all());
    
//         // Validate all incoming fields
//         $validated = $request->validate([
//             'name' => 'nullable|string|max:255',
//             'gender' => 'nullable|string|max:20',
//             'date_of_birth' => 'nullable|date',
//             'birth_time' => 'nullable|string|max:50',
//             'birth_place' => 'nullable|string|max:255',
//             'phone' => 'nullable|string|max:20',
//             'image' => 'nullable|image|max:2048',
//             'palm_images.*' => 'nullable|image|max:4096',
//         ]);
    
//         // Split data by table
//         $userData = [];
//         $customerData = [];
    
//         // Fields for `users` table
//         if (isset($validated['name'])) $userData['name'] = $validated['name'];
//         if (isset($validated['phone'])) $userData['phone'] = $validated['phone'];

//         if ($request->hasFile('image')) {
//             $path = $request->file('image')->store('users', 'public');
//             $userData['image'] = $path;
//         }
    
//         // Fields for `customers` table
//         foreach (['gender', 'date_of_birth', 'birth_time', 'birth_place'] as $field) {
//             if (isset($validated[$field])) {
//                 $customerData[$field] = $validated[$field];
//             }
//         }
    
//         // Handle palm images upload
//         if ($request->hasFile('palm_images')) {
//             $files = $request->file('palm_images');
    
//             if (isset($files[0])) {
//                 $customerData['palm_left'] = $files[0]->store('palm_images', 'public');
//             }
    
//             if (isset($files[1])) {
//                 $customerData['palm_right'] = $files[1]->store('palm_images', 'public');
//             }
//         }
    
//         // ✅ Update both tables
//         if (!empty($userData)) {
//             $user->update($userData);
//         }
    
//         // Assuming your relation is like `$user->customer()`
//         if (!empty($customerData)) {
//             $user->customer()->update($customerData);
//         }
    
//         return CustomerResource::make($user)->additional([
//         'token' => $request->bearerToken(),
//         'message' => 'Profile updated successfully',
//         'status' => 'Success',
// ]);
//     }



    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'name' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255|unique:users,email,' . $user->id,
            'gender' => 'nullable|string|max:20',
            'date_of_birth' => 'nullable|date',
            'birth_time' => 'nullable|string|max:50',
            'birth_place' => 'nullable|string|max:255',
            'phone' => 'nullable|string|max:20',
            'country' => 'nullable|string|max:255',
            'current_location' => 'nullable|string|max:255',
            'image' => 'nullable|image|max:5120',

            'palm_images.*' => 'nullable|image|max:4096',
        ]);

        $userData = [];
        $customerData = [];

        if (isset($validated['name'])) $userData['name'] = $validated['name'];
        if (isset($validated['email'])) $userData['email'] = $validated['email'];
        if (isset($validated['phone'])) $userData['phone'] = $validated['phone'];
        if (isset($validated['country'])) $userData['country'] = $validated['country'];
        if (isset($validated['current_location'])) $userData['current_location'] = $validated['current_location'];

        if ($request->hasFile('image')) {
            $userData['image'] = $request->file('image')->store('users', 'public');
        }

        foreach (['gender','date_of_birth','birth_time','birth_place'] as $field) {
            if (isset($validated[$field])) $customerData[$field] = $validated[$field];
        }

        if ($request->hasFile('palm_images')) {
            $files = $request->file('palm_images');
            if (isset($files[0])) $customerData['palm_left'] = $files[0]->store('palms','public');
            if (isset($files[1])) $customerData['palm_right'] = $files[1]->store('palms','public');
        }

        if (!empty($userData)) $user->update($userData);
        if (!empty($customerData)) $user->customer()->update($customerData);

        return CustomerResource::make($user->fresh(['customer','roles']))->additional([
            'token' => $request->bearerToken(),
            'message' => 'Profile updated successfully',
        ]);
    }


    public function checkCustomerChatRequest($id)
    {
        $request = ChatRequest::with(['astrologer'])
            ->where('id', $id)
            ->where('customer_id', auth()->id())
            ->first();

        if (!$request) {
            return response()->json(["message" => "Request not found"], 404);
        }

        if ($request->status === 'pending' && $request->expires_at < now()) {
            $request->update(['status' => 'expired']);
        }
        $conversation = null;
        $session = null;
    
        if ($request->conversation_id) {
            $conversation = Conversation::with('participants.user')
                ->find($request->conversation_id);
    
            // Also get last active chat session
            $session = ChatSession::where('conversation_id', $request->conversation_id)
                ->where('status', 'active')
                ->first();
        }
    
        return response()->json([
            "status" => $request->status,
            "data" => $request,
            "conversation" => $conversation,
            "chat_session" => $session,
        ]);
    }

    

}
