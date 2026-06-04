<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 leading-tight">
            Chat with {{ $otherUser}}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900">
                    <div id="chat-box" class="h-96 overflow-y-scroll border border-gray-300 rounded-md p-4 mb-4 bg-gray-50">
                        @foreach($messages as $msg)
                            <div class="message mb-4" data-id="{{ $msg->id }}">
                                <div class="font-bold {{ $msg->sender->id === auth()->id() ? 'text-blue-600' : 'text-green-600' }}">
                                    {{ $msg->sender->id === auth()->id() ? 'You' : $msg->sender->name }}
                                </div>
                                <div class="text-gray-800 bg-white p-2 rounded-lg shadow-sm">
                                    {{ $msg->message }}
                                </div>
                                <div class="text-xs text-gray-500 mt-1">
                                    {{ $msg->created_at->format('M d, H:i') }}
                                </div>
                            </div>
                        @endforeach
                    </div>

                    <form id="chat-form">
                        @csrf
                        <div class="flex">
                            <input id="message-input" name="message" class="flex-grow border-gray-300 rounded-l-md focus:ring-blue-500 focus:border-blue-500" placeholder="Type a message..." autocomplete="off">
                            <button class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-r-md" id="send-btn" type="submit">Send</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>

<script>
    document.addEventListener('DOMContentLoaded', function () {
        const conversationId = {{ $conversation->id }};
        const fetchUrl = `{{ route('chat.messages', ['id' => $conversation->id]) }}`;
        const sendUrl  = `{{ route('chat.send', ['id' => $conversation->id]) }}`;
        const myId     = {{ auth()->id() }};
        const chatBox  = document.getElementById('chat-box');
        const form     = document.getElementById('chat-form');
        const input    = document.getElementById('message-input');
        const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');

        // Function to escape HTML to prevent XSS
        function escapeHtml(text) {
            if (!text) return '';
            const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
            return text.replace(/[&<>"']/g, m => map[m]);
        }

        // Function to append a message to the chat box
        function appendMessage(msg) {
            // Avoid adding duplicate messages
            if (document.querySelector(`.message[data-id="${msg.id}"]`)) {
                return;
            }

            const isMe = msg.sender.id === myId;
            const messageHtml = `
                <div class="message mb-4" data-id="${msg.id}">
                    <div class="font-bold ${isMe ? 'text-blue-600' : 'text-green-600'}">
                        ${isMe ? 'You' : escapeHtml(msg.sender.name)}
                    </div>
                    <div class="text-gray-800 bg-white p-2 rounded-lg shadow-sm">
                        ${escapeHtml(msg.message)}
                    </div>
                    <div class="text-xs text-gray-500 mt-1">
                        ${new Date(msg.created_at).toLocaleTimeString([], { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                    </div>
                </div>
            `;
            chatBox.insertAdjacentHTML('beforeend', messageHtml);
            chatBox.scrollTop = chatBox.scrollHeight;
        }

        // Function to fetch and refresh messages
        async function refreshMessages() {
            try {
                const response = await fetch(fetchUrl);
                if (!response.ok) throw new Error('Network response was not ok');
                const messages = await response.json();
                
                // Simple re-render for new messages only
                messages.forEach(msg => appendMessage(msg));

            } catch (e) {
                console.error('Failed to fetch messages:', e);
            }
        }

        // Poll for new messages every 3 seconds
        setInterval(refreshMessages, 3000);

        // Handle form submission to send a message
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const text = input.value.trim();
            if (!text) return;

            try {
                const response = await fetch(sendUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': csrfToken,
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({ message: text })
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(`Send failed: ${errorText}`);
                }

                const newMsg = await response.json();
                appendMessage(newMsg);
                input.value = '';
                input.focus();
            } catch (err) {
                console.error('Error sending message:', err);
            }
        });

        // Scroll to the bottom of the chat box on initial load
        chatBox.scrollTop = chatBox.scrollHeight;
    });
</script>
</x-app-layout>