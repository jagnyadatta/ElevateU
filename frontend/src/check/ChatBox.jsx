import { useEffect, useRef, useState } from "react";
import io from "socket.io-client";
import axios from "axios";
import { BACKEND_API_END_POINT, CHAT_API_END_POINT, FIND_USER_API_END_POINT } from "@/utils/constant";
import Loader from "@/components/ui/Loader";
import { 
  Send, 
  Smile, 
  Paperclip, 
  CheckCheck, 
  Building, 
  GraduationCap, 
  ShieldCheck, 
  Calendar, 
  ExternalLink,
  Info
} from "lucide-react";
import { Link } from "react-router-dom";

// const socket = io("http://localhost:8080"); // Adjust your backend port

const ChatBox = ({ senderId, receiverId }) => {
  const [loader, setLoader] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [currUser, setCurrUser] = useState({});
  const [showInfoSidebar, setShowInfoSidebar] = useState(false);
  const socketRef = useRef();
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // console.log(senderId, receiverId);

  useEffect(() => {
    // Establish socket connection
    socketRef.current = io(BACKEND_API_END_POINT); // update if needed
    const socket = socketRef.current;
    socket.emit("register", senderId);

    socket.emit("join", { senderId, receiverId });

    // Fetch previous messages
    const fetchMessages = async () => {
      try {
        setLoader(true);
        const user = await axios.post(`${FIND_USER_API_END_POINT}/find`, { _id: receiverId }, {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        });
        const check = user.data;
        if (check.success) {
          if (check.userDetails1) {
            setCurrUser(check.userDetails1);
          }
          if (check.userDetails2) {
            setCurrUser(check.userDetails2);
          }
        }
        const res = await axios.get(`${CHAT_API_END_POINT}/${senderId}/${receiverId}`);
        if (res.data.success) {
          setMessages(res.data.messages);
        }
      } catch (error) {
        console.error("Failed to fetch chat history", error);
      } finally {
        setLoader(false);
      }
    };

    fetchMessages();

    // Receive message
    socket.on("receive-message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    // Cleanup socket on component unmount
    return () => {
      socket.disconnect();
    };
  }, [senderId, receiverId]);

  const sendMessage = async () => {
    if (!newMsg.trim()) return;

    const messageData = {
      senderId,
      receiverId,
      content: newMsg.trim(),
      createdAt: new Date().toISOString(),
    };

    // Emit to socket
    socketRef.current.emit("send-message", messageData);

    // Update local state
    setMessages((prev) => [...prev, messageData]);
    setNewMsg("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleInputChange = (e) => {
    setNewMsg(e.target.value);
    // Auto-grow textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  // Scroll to the bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    console.log("Updated currUser:", currUser);
  }, [currUser]);

  // Helper to group messages by date
  const getMessageDate = (timestamp) => {
    if (!timestamp) return "Today";
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  };

  if (loader) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-slate-50/50 dark:bg-slate-900/50">
        <Loader />
        <p className="text-xs text-slate-500 mt-3 animate-pulse">Connecting to encrypted conversation...</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-row bg-slate-50 dark:bg-slate-950 font-primary overflow-hidden">
      
      {/* Main Conversation Stream */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800">
        
        {/* Chat Header */}
        <div className="h-16 px-4 sm:px-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between shrink-0 z-10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              <img
                src={currUser.profileImage || "https://t3.ftcdn.net/jpg/02/43/12/34/360_F_243123463_zTooub557xEWABDLk0jJklDyLSGl2jrr.jpg"}
                alt={currUser.name || "User"}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-500/20 shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                  {currUser.name || "Counsellor"}
                </h3>
                {currUser.role && (
                  <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                    {currUser.role}
                  </span>
                )}
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Active on ElevateU</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {currUser._id && (
              <Link
                to={`/profilecouncil/${currUser._id}`}
                className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 text-xs font-semibold hover:bg-blue-100 transition-colors"
              >
                <span>View Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}

            <button
              onClick={() => setShowInfoSidebar(!showInfoSidebar)}
              className={`p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer ${
                showInfoSidebar ? "bg-slate-100 dark:bg-slate-800 text-blue-600" : ""
              }`}
              title="Toggle info panel"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages Scrollable History */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/60 dark:bg-slate-950/40">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-xs">
                <GraduationCap className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">
                Start your conversation with {currUser.name || "your counsellor"}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                Ask questions regarding admissions, college cutoffs, syllabus rigor, or branch opportunities.
              </p>
            </div>
          ) : (
            messages.map((msg, index) => {
              const isSender = msg.sender === senderId || msg.senderId === senderId;
              const prevMsg = messages[index - 1];
              const currentDate = getMessageDate(msg.createdAt);
              const prevDate = prevMsg ? getMessageDate(prevMsg.createdAt) : null;
              const showDateSeparator = currentDate !== prevDate;

              return (
                <div key={index} className="space-y-4">
                  {/* Date Separator Pill */}
                  {showDateSeparator && (
                    <div className="flex justify-center my-3">
                      <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400 shadow-2xs">
                        {currentDate}
                      </span>
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div className={`flex items-end gap-2 ${isSender ? "justify-end" : "justify-start"}`}>
                    {!isSender && (
                      <img
                        src={currUser.profileImage || "/image/ElevateU.png"}
                        alt={currUser.name || "Counsellor"}
                        className="w-7 h-7 rounded-full object-cover shrink-0 mb-1"
                      />
                    )}

                    <div
                      className={`relative max-w-[82%] sm:max-w-md px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-xs ${
                        isSender
                          ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-xs"
                          : "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/80 rounded-bl-xs"
                      }`}
                    >
                      <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                      
                      <div
                        className={`flex items-center justify-end gap-1 text-[10px] mt-1 ${
                          isSender ? "text-blue-100/80" : "text-slate-400"
                        }`}
                      >
                        <span>
                          {msg.createdAt
                            ? new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                            : ""}
                        </span>
                        {isSender && <CheckCheck className="w-3 h-3 text-blue-200" />}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input Box */}
        <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 shrink-0">
          <div className="flex items-end gap-2 bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-1.5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
            <textarea
              ref={textareaRef}
              rows={1}
              value={newMsg}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
              className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none resize-none max-h-32 leading-relaxed"
            />

            <button
              type="button"
              onClick={sendMessage}
              disabled={!newMsg.trim()}
              className={`p-2.5 rounded-xl shrink-0 transition-all cursor-pointer ${
                newMsg.trim()
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/25 active:scale-95"
                  : "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Contextual Counsellor Info Sidebar (Collapsible) */}
      {showInfoSidebar && currUser.name && (
        <div className="w-72 bg-white dark:bg-slate-900 border-l border-slate-200/80 dark:border-slate-800 p-5 hidden lg:flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200 shrink-0">
          <div className="space-y-5 text-center">
            <div className="w-20 h-20 rounded-full mx-auto overflow-hidden ring-4 ring-blue-500/20 shadow-md">
              <img
                src={currUser.profileImage || "/image/ElevateU.png"}
                alt={currUser.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">{currUser.name}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{currUser.email}</p>
              <span className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-3 h-3" />
                Verified Mentor
              </span>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-left text-xs">
              {currUser.collegeName && (
                <div>
                  <span className="text-slate-400 block text-[11px]">College</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1 mt-0.5">
                    <Building className="w-3.5 h-3.5 text-blue-500" />
                    {currUser.collegeName}
                  </span>
                </div>
              )}

              {currUser.branch && (
                <div>
                  <span className="text-slate-400 block text-[11px]">Stream</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5 block">
                    {currUser.branch}
                  </span>
                </div>
              )}

              {currUser.about && (
                <div>
                  <span className="text-slate-400 block text-[11px]">About</span>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5 line-clamp-4">
                    {currUser.about}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            {currUser._id && (
              <Link to={`/profilecouncil/${currUser._id}`} className="block w-full">
                <button className="w-full py-2.5 px-4 rounded-xl bg-blue-50 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-slate-700 text-blue-600 dark:text-blue-400 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer">
                  <span>View Full Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </Link>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default ChatBox;
