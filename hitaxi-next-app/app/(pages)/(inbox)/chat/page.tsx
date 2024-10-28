"use client";

import Link from "next/link";
import ChatItem from "@/app/components/items/ChatItem";
import chatData from "@/app/data/chats.json";
import AddButton from "@/public/svg/add-button.svg";
import HorizontalBar from "@/app/components/layout/horizontalbar";
import Navbar from "@/app/components/layout/navbar";
import SideNav from '@/app/components/navbars/SideNav';
import BottomBar from "@/app/components/layout/bottombar";

export default function Chat(): JSX.Element {
    
    return (
        <div className="max-h-full max-w-screen-sm overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-400 scrollbar-hide">
            <Navbar title="Inbox" hasChildNode={false}  searchEnable={true} moreOptionEnable={true}/>

            <HorizontalBar initialRoute={'chat'}/>
                {chatData.map((chat, index) => {
                    return (
                        <Link 
                            key={index} href="/chat/chatdetail">
                            <ChatItem
                                name={chat.name}
                                message={chat.messages.length > 0 ? chat.messages[chat.messages.length - 1].content : 'No messages yet'}
                                avatarUrl={chat.avatarUrl}
                                unreadCount={chat.unreadCount}
                                lastMessageTime={chat.lastMessageTime}
                            />
                        </Link>
                    );
                })}
            <AddButton
                className="duration-500 ease-in-out cursor-pointer absolute bottom-1/4 right-1/3"
            />
            <div className="fixed bottom-0">
                <SideNav showLocationInput={false} showToggle={false} />
            </div>

        </div>
    );

}