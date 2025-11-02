// Initialize SDK with custom watcher config
import { IMessageSDK } from "@photon-ai/imessage-kit";
const sdk = new IMessageSDK({
    watcher: {
        pollInterval: 3000,  // Check every 3 seconds (default: 2000ms)
        unreadOnly: false     // Watch all messages (default: false)
                             // Set to true to only watch unread messages
    }
})


// Start watching for new messages
 sdk.startWatching({
    // Callback for 1-on-1 messages (default behavior)
    onNewMessage: async (message) => {
        console.log('New message:')
        
        // Auto-reply using chain API
        await sdk.message(message)
            .ifFromOthers()
            .replyText('Thanks for using LeafLink! Your message has been received.')
            .execute()
    },
    
    // Error handler
    onError: (error) => {
        console.error('Watcher error:', error)
    }
})

