import axios from "axios"; // Import axios
import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { FaPaperPlane, FaRobot, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const AssistantContainer = styled(motion.div)`
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  background: linear-gradient(to right, #ff7b19, #fa0e5f);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.6);
  cursor: pointer;
`;

const ChatBox = styled.div`
  position: fixed;
  bottom: 90px;
  right: 20px;
  width: 320px;
  max-height: 400px;
  background: #1e1e1e;
  border: 2px solid #fa0e5f;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  background: linear-gradient(to right, #ff7b19, #fa0e5f);
  padding: 8px;
  color: #fff;
  text-align: center;
  font-weight: bold;
  font-size: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MessagesContainer = styled.div`
  padding: 10px;
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background: linear-gradient(to right, #ff7b19, #fa0e5f);
    border-radius: 10px;
  }
  &::-webkit-scrollbar-track {
    background: #1e1e1e;
    border-radius: 10px;
  }
`;

const Message = styled.div`
  align-self: ${(props) => (props.isUser ? "flex-end" : "flex-start")};
  background: ${(props) => (props.isUser ? "#ff7b19" : "#fa0e5f")};
  color: white;
  padding: 8px 12px;
  border-radius: 15px;
  font-size: 14px;
  max-width: 80%;
  white-space: pre-wrap;
`;

const InputBox = styled.div`
  display: flex;
  border-top: 1px solid #555;
`;

const Input = styled.input`
  flex: 1;
  padding: 10px;
  border: none;
  color: #fff;
  background: #1e1e1e;
  outline: none;
`;

const SendButton = styled.button`
  background: transparent;
  border: none;
  color: #fa0e5f;
  padding: 10px;
  font-size: 18px;
  cursor: pointer;
`;

const BotIcon = styled.div`
  align-self: flex-start;
  background: linear-gradient(to right, #ff7b19, #fa0e5f);
  color: white;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const VirtualAssistant = () => {
  const navigate = useNavigate();
  const [chatVisible, setChatVisible] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Predefined responses for FAQ
  const faqResponses = {
    "how are you": "I'm doing great, thank you for asking! How can I assist you today?",
    "who are you": "I'm GamerX, your virtual assistant here to help you with various queries.",
    "hello": "Hi there! How can I help you today?",
    "bye": "Goodbye! Feel free to reach out anytime.",
    "thanks": "You're welcome! Let me know if you need any help.",
  };

  useEffect(() => {
    const hours = new Date().getHours();
    let greeting = "Hello!";
    if (hours < 12) greeting = "Good Morning!";
    else if (hours < 18) greeting = "Good Afternoon!";
    else greeting = "Good Evening!";

    setMessages([
      {
        isUser: false,
        text: `${greeting} This is GamerX, your Virtual Assistant. How can I assist you? I can help with navigating to Contact, Game Reviews, About Us pages, or help with FAQs!`,
      },
    ]);
  }, [chatVisible]);

  const fetchGameDetails = async (gameTitle) => {
    try {
      const response = await axios.get(
        `https://themrgamer.com/assistantGameDetails.php?title=${gameTitle}`
      );
      if (response.data.status === "success") {
        return response.data.data;
      } else {
        return { error: response.data.message };
      }
    } catch (error) {
      return { error: "Failed to fetch game details. Please try again later." };
    }
  };

  const handleSendMessage = async () => {
    if (input) {
      const userMessage = input.toLowerCase().trim();
      let botReply = "I'm not sure how to help with that yet!";

      // Add user message to the chat
      setMessages((prevMessages) => [
        ...prevMessages,
        { isUser: true, text: input },
      ]);

      // Handling FAQ responses
      if (faqResponses[userMessage]) {
        botReply = faqResponses[userMessage];
        setMessages((prevMessages) => [
          ...prevMessages,
          { isUser: false, text: botReply },
        ]);
        setInput("");
        return;
      }

      // Handle navigation for pages like Contact, About Us, etc.
      if (userMessage.includes("contact")) {
        botReply = "Navigating to the Contact page... Please hold on.";
        setMessages((prevMessages) => [
          ...prevMessages,
          { isUser: false, text: botReply },
        ]);
        navigate("/ContactUs");
      } else if (userMessage.includes("reviews")) {
        botReply = "Navigating to the Game Reviews page... Please hold on.";
        setMessages((prevMessages) => [
          ...prevMessages,
          { isUser: false, text: botReply },
        ]);
        navigate("/ReviewsPage");
      } else if (userMessage.includes("about")) {
        botReply = "Navigating to the About Us page... Please hold on.";
        setMessages((prevMessages) => [
          ...prevMessages,
          { isUser: false, text: botReply },
        ]);
        navigate("/AboutUs");}
        else if (["customer", "support", "care", "email"].some((support) =>
          userMessage.includes(support))) {
          botReply = "For any query & support you can mail us on contact@themrgamer.com";
          setMessages((prevMessages) => [
            ...prevMessages,
            { isUser: false, text: botReply },
          ]);
      } else if (userMessage.includes("community")) {
        botReply = "Navigating to the Community page... Please hold on.";
        setMessages((prevMessages) => [
          ...prevMessages,
          { isUser: false, text: botReply },
        ]);
        navigate("/CommunityPage");
      } else if (
        ["game", "games", "game details", "about game", "game info"].some((keyword) =>
          userMessage.includes(keyword)
        )
      ) {
        const gameTitle = userMessage.replace(/game|details|about|info/gi, "").trim();
        if (gameTitle) {
          botReply = "Fetching details for the game... Please hold on.";
          const gameDetails = await fetchGameDetails(gameTitle);

          if (!gameDetails.error) {
            botReply = `Here are the details for "${gameDetails.title}":\n- Description: ${gameDetails.description}\n- Category: ${gameDetails.category}`;
            setMessages((prevMessages) => [
              ...prevMessages,
              { isUser: false, text: botReply },
            ]);
          } else {
            botReply = gameDetails.error;
            setMessages((prevMessages) => [
              ...prevMessages,
              { isUser: false, text: botReply },
            ]);
          }
        } else {
          botReply = "Please provide the title of the game.";
          setMessages((prevMessages) => [
            ...prevMessages,
            { isUser: false, text: botReply },
          ]);
        }
      } else {
        setMessages((prevMessages) => [
          ...prevMessages,
          { isUser: false, text: botReply },
        ]);
      }

      // Clear input after sending the message
      setInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <>
      <AssistantContainer
        whileHover={{ scale: 1.1 }}
        onClick={() => setChatVisible(!chatVisible)}
      >
        <FaRobot size={30} color="#fff" />
      </AssistantContainer>
      {chatVisible && (
        <ChatBox>
          <Header>
            GamerX
            <FaTimes
              size={20}
              color="#fff"
              onClick={() => setChatVisible(false)}
              style={{ cursor: "pointer" }}
            />
          </Header>
          <MessagesContainer>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "center" }}>
                {!msg.isUser && (
                  <BotIcon>
                    <FaRobot size={15} />
                  </BotIcon>
                )}
                <Message isUser={msg.isUser}>{msg.text}</Message>
              </div>
            ))}
          </MessagesContainer>
          <InputBox>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
            />
            <SendButton onClick={handleSendMessage}>
              <FaPaperPlane />
            </SendButton>
          </InputBox>
        </ChatBox>
      )}
    </>
  );
};

export default VirtualAssistant;
