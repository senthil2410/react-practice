import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const ChatApp = () => {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState('');
    const websocket = useRef();
    const messageContainer = useRef();

    useEffect(() => {
        websocket.current = new WebSocket('wss://echo.websocket.events');

        websocket.current.onopen = () => {
            console.log('Connection started');
        };

        websocket.current.onmessage = (event) => {
            setMessages((prev) => [...prev, `Receiver :${event.data}`]);
        };

        websocket.current.onerror = () => {
            console.log('There is an error message');
        };
        websocket.current.onclose = () => {
            console.log('Connection closed');
        };

        return () => {
            websocket.current.close();
        };
    }, []);

    useLayoutEffect(() => {
        const element = messageContainer.current;

        if (element) {
            element.scrollTop = element.scrollHeight;
        }
    }, [messages]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessages((prev) => [...prev, `Sender :${text}`]);
        websocket.current.send(text);
        console.log('added');
    };

    return (
        <>
            <div
                ref={messageContainer}
                style={{
                    height: '80px',
                    width: '60%',
                    overflowY: 'auto',
                    margin: '20px',
                    padding: '10px',
                }}
            >
                {messages.map((message, index) => (
                    <li key={index}>{message}</li>
                ))}
            </div>

            <div className='sendMesages'>
                <input
                    type='text'
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder='Type here'
                />

                <button type='button' onClick={handleSubmit}>
                    Send
                </button>
            </div>
        </>
    );
};

export default ChatApp;
