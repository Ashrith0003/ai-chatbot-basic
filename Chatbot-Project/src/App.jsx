import { useState ,useEffect,useRef} from 'react'
import{ Chatbot } from 'supersimpledev'
import './App.css'

    function ChatInput({chatMessages,setChatMessages}){
        const[inputText,setInputText]=useState('');
        function SaveInputText(event){
            setInputText(event.target.value);
        }
        function sendMessages(){
            const NewChatMessages=[
                ...chatMessages,
                {
                    message:inputText,
                    sender:'user',
                    id:crypto.randomUUID()
                }
            ]
                setChatMessages(NewChatMessages); 

           const response = Chatbot.getResponse(inputText);
            setChatMessages([
                ...NewChatMessages,
                {
                    message:response,
                    sender:'robot',
                    id:crypto.randomUUID()
                }
            ]); 

            setInputText('');
        }

        function Reset(){
            setInputText('')
        }

        return(
            <div className="chat-search-box">                                                   
                <input type="text" 
                placeholder="send a message to chatbot" 
                size ="30" 
                onChange = {SaveInputText} 
                value={inputText}
                onKeyDown ={(event) =>{
                   if(event.key ==="Enter"){
                        sendMessages();
                    }

                    if(event.key ==="Escape"){
                        Reset();
                    }
            
                }
                } 
                className="search-box"
                />
                <button onClick={sendMessages} className='send-button'>
                    Send
                </button>     
            </div>
        )
    }


    function MessageItem({message,sender} ){        
        return(
            <div className={sender==='robot'?'chat-message-robot':'chat-message-user'}>
            {
            (sender === "robot") && 
            (<img src="robot.png" className="chat-message-profile" ></img>)
            }
            <div className='chat-message-text'>
            {message}
            </div>
            {
            (sender === "user" )&& 
            (<img src="user.png" className="chat-message-profile"></img>)
        }
            </div>
        )
    }

        function ChatMessage({chatMessages}){
        const bottomRef = useRef(null);
        useEffect(() => {
            bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, [chatMessages]);
            return(
            <div className='chat-message-container'>
        
            {chatMessages.map(item=>(
               
            <MessageItem
            key={item.id}
            message={item.message}
            sender={item.sender}
                />
            ))} 
            
            <div ref={bottomRef}></div>
            </div>
        );     
        }  


    function App(){
        const[chatMessages,setChatMessages] = useState([
            { 
            message:"hello chatbot",
            sender:"user",id:"id1"},
            {message:"Hello! How can i help you?", 
            sender:"robot",id:"id2"},{
            message:"can you get me todays date?",
            sender:"user",id:"id3"
            },{
            message:"Today is december 29",
            sender:"robot",id:"id4"
            },
            {
            message:"how about flip coin" ,
            sender:"user",id:"id5"
            },
            {
            message:"Sure! You got tails",
            sender:"robot",id:"id6"
            }]);

            
        return(
        <div className="app-container">
        <button onClick={()=>setChatMessages([])}>Clear chat</button>
      
         <ChatMessage 
          chatMessages={chatMessages}
         />
        <ChatInput 
         chatMessages={chatMessages}
         setChatMessages ={setChatMessages}
         />
        </div>

        )
    }

export default App
