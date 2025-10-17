"use client";
import { IoMdClose } from "react-icons/io";
import { Dialog, DialogContent } from "../ui/storyPlayerDialog";
import useAppStore from "@/Store/useAppStore";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";

const AskQuestion = () => {
  const router = useRouter();
  const {
    isAskQuestionOpen,
    setAskQuestionOpen,
    askedQuestion,
    setAskedQuestion,
    isUserLoggedIn,
    setAuthModalOpen,
    showToast,
  } = useAppStore();

  const inputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);

  async function submitQuestion() {
   
    setIsLoading(true);
    try {
      const FormData = {
        userId: 25,
        question: askedQuestion,
      };
      const apiUrl = "/api/ask-question";
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(FormData),
      });

      const data = await response.json();

      if (data.success) {
        toast({
          variant: "success",
          duration: 2000,
          title: data.message,
          description: "Thank you for asked Question. Stay tuned for the updates.",
          // action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
        router.push("/faqs?myQuestionId=5&id=1-" + askedQuestion);
        setAskedQuestion("");
        setAskQuestionOpen(false);
        // return data;
      } else {
        // showToast(data.error, "error");
        toast({
          variant: "error",
          duration: 2500,
          title:'Something Went Wrong Try Again !' ,
          description: data.error,
          // action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
        // return data;
      }
    } catch (error) {
      console.error("An error occurred while making the API call:", error);
      return { success: false, error: error.message };
    }
    setIsLoading(false);
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (askedQuestion.trim() === "") {
      inputRef.current.focus();
      alert("Please enter a question");
      return;
    }

    if (!isUserLoggedIn) {
      setAuthModalOpen();
      return;
    } else {
      submitQuestion();
    }
  }

  useEffect(() => {
    if (askedQuestion.trim() !== "" && isUserLoggedIn) {
      submitQuestion();
    }
  }, [isUserLoggedIn]);

  return (
    <Dialog open={isAskQuestionOpen} onOpenChange={setAskQuestionOpen}>
      <DialogContent className="  overflow-hidden  md:h-fit p-0 m-0 pb-3 border-none outline-none bg-gradient-to-bl from-[#ececff] to-[#d7f7d7]">
        <div className="bg-[var(--active-color)] h-fit relative  py-4">
          <button
            title="close"
            onClick={() => setAskQuestionOpen(false)}
            className=" absolute top-1 text-xl right-1   hover:bg-red-600 text-white"
          >
            <IoMdClose />
            <span className="sr-only">close ask question</span>
          </button>

          <h3 className="text-white text-center font-semibold text-xl md:text-3xl">
            Ask Question
          </h3>
        </div>
        <div className="px-3">
          <form onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              id="question"
              rows={5}
              value={askedQuestion}
              onChange={(e) => setAskedQuestion(e.target.value)}
              placeholder="Type your question here..."
              className="w-full p-2 border placeholder:text-[var(--active-color)] border-white rounded-md  focus:outline-none focus:border-[var(--active-color)]"
            ></textarea>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 py-2 bg-[var(--active-color)] text-white font-semibold rounded-md"
            >
           
              {isLoading ? (
                <>
                  <div class="size-6 border-4 border-t-[var(--active-color)] border-gray-300 rounded-full animate-spin"></div>

                  <span>Processing...</span>
                </>
              ) : (
                <span>Submit</span>
              )}
            </button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AskQuestion;
