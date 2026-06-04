@extends('layouts.app')

@section('content')
<div class="container">
    <h3>Chat with {{ $otherUser->name }}</h3>

    <div id="chat-box" style="height:400px; overflow-y:scroll; border:1px solid #ccc; padding:10px; background:#fff;">
        @foreach($messages as $msg)
            <div class="message" data-id="{{ $msg->id }}" style="margin-bottom:10px;">
                <strong>{{ $msg->sender->id === auth()->id() ? 'You' : $msg->sender->name }}:</strong>
                <div>{{ $msg->message }}</div>
                <small class="text-muted">{{ $msg->created_at->diffForHumans() }}</small>
            </div>
        @endforeach
    </div>

    <form id="chat-form" style="margin-top:12px;">
        @csrf
        <div class="input-group">
            <input id="message-input" name="message" class="form-control" placeholder="Type a message..." autocomplete="off">
            <button class="btn btn-primary" id="send-btn" type="submit">Send</button>
        </div>
    </form>
</div>

<script>
    const conversationId = {{ $conversation->id }};
    const fetchUrl = "{{ route('chat.messages', ['id' => $conversation->id]) }}";
    const sendUrl  = "{{ route('chat.send', ['id' => $conversation->id]) }}";
    const myId     = {{ auth()->id() }};
    const chatBox  = document.getElementById('chat-box');
    const form     = document.getElementById('chat-form');
    const input    = document.getElementById('message-input');

    function escapeHtml(text) {
        if (!text) return '';
        return text.replace(/[&<>"']/g, function(m) {
            return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m];
        });
    }

    function appendMessage(msg) {
        const div = document.createElement('div');
        div.classList.add('message');
        div.dataset.id = msg.id;
        div.style.marginBottom = '10px';
        div.innerHTML = '<strong>' + (msg.sender.id === myId ? 'You' : escapeHtml(msg.sender.name)) + ':</strong>' +
                        '<div>' + escapeHtml(msg.message) + '</div>' +
                        '<small class="text-muted">' + new Date(msg.created_at).toLocaleString() + '</small>';
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

async function refreshMessages() {
    try {
        const res = await fetch(fetchUrl, { credentials: 'same-origin' });
        if (!res.ok) return;
        const messages = await res.json();
        // quick simple re-render (replace all)
        chatBox.innerHTML = '';
        messages.forEach(m => appendMessage(m));
    } catch (e) {
        console.error('refresh error', e);
    }
}

// Poll every 2.5 seconds
setInterval(refreshMessages, 2500);


    // send message
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        try {
            const token = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
            const res = await fetch(sendUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                credentials: 'same-origin',
                body: JSON.stringify({ message: text })
            });

            if (!res.ok) {
                console.error('send failed', await res.text());
                return;
            }

            const newMsg = await res.json();
            appendMessage(newMsg);
            input.value = '';
            input.focus();
        } catch (err) {
            console.error(err);
        }
    });

    // initial scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
</script>
@endsection
