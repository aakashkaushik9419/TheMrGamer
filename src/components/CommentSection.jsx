import React, { useState } from "react";
import "tailwindcss/tailwind.css";

const Popup = ({ message, onClose }) => (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
    <div className="bg-white p-4 rounded shadow-lg max-w-sm w-full">
      <p className="text-gray-800 mb-4">{message}</p>
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={onClose}
      >
        Close
      </button>
    </div>
  </div>
);

const CommentSection = ({ isLoggedIn, onCommentSubmit }) => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([
    {
      id: 1,
      text: "Great game! Had a lot of fun playing it.",
      username: "Gamer123",
      date: "2024-12-10",
      replies: [],
    },
    {
      id: 2,
      text: "The graphics are amazing but the story could use some work.",
      username: "PixelPusher",
      date: "2024-12-11",
      replies: [],
    },
    {
      id: 3,
      text: "Not my cup of tea, but I can see why others like it.",
      username: "CasualPlayer",
      date: "2024-12-12",
      replies: [],
    },
  ]);
  const [popupMessage, setPopupMessage] = useState(null);
  const [replyForms, setReplyForms] = useState({});

  const toggleReplyForm = (commentId) => {
    setReplyForms((prev) => ({ ...prev, [commentId]: !prev[commentId] }));
  };

  const handleCommentSubmit = () => {
    if (!isLoggedIn) {
      setPopupMessage("You need to be logged in to post a comment.");
      return;
    }

    if (comment.trim() === "") {
      setPopupMessage("Comment cannot be empty.");
      return;
    }

    const newComment = {
      id: Date.now(),
      text: comment,
      username: "Anonymous", // Replace this with actual username when available
      date: new Date().toISOString().split("T")[0],
      replies: [],
    };

    setComments([newComment, ...comments]);
    setComment("");
    if (onCommentSubmit) onCommentSubmit(newComment);
  };

  const handleReplySubmit = (commentId, replyText) => {
    if (!isLoggedIn) {
      setPopupMessage("You need to be logged in to post a reply.");
      return;
    }

    if (replyText.trim() === "") {
      setPopupMessage("Reply cannot be empty.");
      return;
    }

    setComments((prevComments) =>
      prevComments.map((c) =>
        c.id === commentId
          ? {
              ...c,
              replies: [
                ...c.replies,
                {
                  id: Date.now(),
                  text: replyText,
                  username: "Anonymous", // Replace this with actual username when available
                  date: new Date().toISOString().split("T")[0],
                },
              ],
            }
          : c
      )
    );
    toggleReplyForm(commentId);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-20">
      <h2 className="text-2xl font-semibold mb-4 text-gray-100">Comments</h2>

      <div className="mb-4">
        <textarea
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
          placeholder={
            isLoggedIn
              ? "Write your review about the game..."
              : "Log in to leave a comment."
          }
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          disabled={!isLoggedIn}
        />
        <button
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400"
          onClick={handleCommentSubmit}
          disabled={!isLoggedIn}
        >
          Post Comment
        </button>
      </div>

      <div className="space-y-4">
        {comments.map((c) => (
          <div
            key={c.id}
            className="p-4 border border-gray-200 rounded-md bg-gray-950"
          >
            <div className="flex justify-between">
              <p className="font-semibold text-gray-100">{c.username}</p>
              <p className="text-sm text-gray-500">{c.date}</p>
            </div>
            <p className="text-gray-400 mt-2">{c.text}</p>
            <div className="mt-4">
              {c.replies.map((reply) => (
                <div
                  key={reply.id}
                  className="ml-4 p-2 border border-gray-200 rounded-md bg-gray-100"
                >
                  <div className="flex justify-between">
                    <p className="font-semibold text-gray-800">{reply.username}</p>
                    <p className="text-sm text-gray-500">{reply.date}</p>
                  </div>
                  <p className="text-gray-600 mt-2">{reply.text}</p>
                </div>
              ))}
            </div>
            <button
              className="mt-2 text-transparent bg-custom-gradient bg-clip-text hover:underline"
              onClick={() => toggleReplyForm(c.id)}
            >
              Reply
            </button>
            {replyForms[c.id] && (
              <ReplyForm
                isLoggedIn={isLoggedIn}
                onReply={(replyText) => handleReplySubmit(c.id, replyText)}
              />
            )}
          </div>
        ))}
      </div>

      {popupMessage && (
        <Popup message={popupMessage} onClose={() => setPopupMessage(null)} />
      )}
    </div>
  );
};

const ReplyForm = ({ isLoggedIn, onReply }) => {
  const [reply, setReply] = useState("");

  const handleReply = () => {
    if (reply.trim() !== "") {
      onReply(reply);
      setReply("");
    }
  };

  return (
    <div className="mt-2">
      <textarea
        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        rows="2"
        placeholder={
          isLoggedIn
            ? "Write a reply..."
            : "Log in to leave a reply."
        }
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        disabled={!isLoggedIn}
      />
      <button
        className="mt-2 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300"
        onClick={handleReply}
        disabled={!isLoggedIn}
      >
        Reply
      </button>
    </div>
  );
};

export default CommentSection;