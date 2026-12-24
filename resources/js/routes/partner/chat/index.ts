import sessions from './sessions'
import messages from './messages'
const chat = {
    sessions: Object.assign(sessions, sessions),
messages: Object.assign(messages, messages),
}

export default chat