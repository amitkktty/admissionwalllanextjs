"use client";
import React, { useState } from "react";

const CommentAndReply = ({ object }) => {
  const [comments, setComments] = useState(object);
  const [replyBox, setReplyBox] = useState({});
  const [replyText, setReplyText] = useState({});

  function daysBetweenDates(startDate) {
    const currentDate = new Date();
    const start = new Date(startDate);
    const timeDifference = currentDate - start;
    const daysDifference = timeDifference / (1000 * 3600 * 24);
    return Math.floor(daysDifference);
  }

  const toggleReplyBox = (commentId) => {
    setReplyBox((prev) => ({ ...prev, [commentId]: !prev[commentId] }));
  };

  const handleReplyChange = (commentId, text) => {
    setReplyText((prev) => ({ ...prev, [commentId]: text }));
  };

  const handleReplySubmit = (commentId) => {
    if (!replyText[commentId]) return;
    
    const newReply = {
      id: Date.now(),
      userId: 999,
      user: "You",
      img: "https://example.com/images/your-avatar.jpg",
      text: replyText[commentId],
      date: new Date().toISOString().split("T")[0],
      replies: [],
    };

    const updatedComments = comments.map((comment) => {
      if (comment.id === commentId) {
        return { ...comment, replies: [...comment.replies, newReply] };
      }
      return comment;
    });

    setComments(updatedComments);
    setReplyText({ ...replyText, [commentId]: "" });
    setReplyBox({ ...replyBox, [commentId]: false });
  };

  const renderComments = (comments) => {
    return comments.map((comment) => (
      <div key={comment.id} className=" p-2 py-3 rounded-md">
        <div className="flex items-start space-x-3">
          <img loading="lazy"
            src={"/Logo/user.png"}
            alt={comment.user}
            className="rounded-full border mt-1 size-9"
          />
          <div>
            <p className="font-semibold">
              {comment.user}{" "}
              <span className="text-sm ml-1 text-[var(--muted-color)]">
                {daysBetweenDates(comment.date) + " days"}
              </span>{" "}
            </p>
            <p className=" -mt-1 text-sm text-[var(--muted-color)]">
              {comment.text}
            </p>
            <div className=" mt-1 flex items-center gap-3 text-sm">
              <button
              //   onClick={() => toggleReplyBox(comment.id)}
              >
                Follow
              </button>
              <button
                onClick={() => toggleReplyBox(comment.id)}
                className="text-[var(--active-color)] font-semibold "
              >
                Reply
              </button>
            </div>
            {replyBox[comment.id] && (
              <div className="mt-2">
                <input
                  type="text"
                  value={replyText[comment.id] || ""}
                  onChange={(e) =>
                    handleReplyChange(comment.id, e.target.value)
                  }
                  className="border rounded w-full p-2 text-sm"
                  placeholder="Write a reply..."
                />
                <button
                  onClick={() => handleReplySubmit(comment.id)}
                  className="bg-[var(--active-color)] text-white text-sm px-3 py-1 rounded mt-2"
                >
                  Submit
                </button>
              </div>
            )}
          </div>
        </div>
        <div className=" ml-3 mt-2 bg-[var(--college-card-bg-color)] rounded-md">{renderComments(comment.replies)}</div>
      </div>
    ));
  };

  return (
    <div className=" mx-auto rounded-lg">
      {renderComments(comments)}
    </div>
  );
};

export default CommentAndReply;
