"use client";
import ReviewSkeleton from "@/components/skeleton/ReviewSkeleton";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/ui/rating";
import { calculateTime } from "@/utils/formatDistance";

import Image from "@/components/ui/safe-image";
import nonUser from "@/assets/image/user-profile/nonUser.png";
import { useState } from "react";

const CustomerFeedbacks = ({
  reviews,
  isLoading,
}: {
  reviews: any[];
  isLoading: boolean;
}) => {
  const [showFeedbacks, setShowFeedbacks] = useState(4);

  return (
    <div id="reviews">
      <h1 className=" text-xl font-semibold text-primary-black lg:text-2xl xl:text-4xl">
        Customer Feedback
      </h1>

      {isLoading ? (
        Array(4)
          .fill(0)
          .map((_, index) => (
            <div className="lg:w-3/4" key={index}>
              <ReviewSkeleton />
            </div>
          ))
      ) : !reviews?.length ? (
        <div className="mt-20">
          <p className="text-lg text-gray-500">No reviews yet.</p>
        </div>
      ) : (
        <div className="lg:w-3/4">
          {/*feedbacks */}
          {reviews?.slice(0, showFeedbacks)?.map((review, index) => (
            <div className="mt-6" key={review?._id || index}>
              <div>
                <div className="flex flex-wrap justify-between gap-x-8 gap-y-2">
                  <div className="flex items-center gap-3">
                    {review?.user?.image ? (
                      <Image
                        src={review?.user?.image}
                        alt="userImage"
                        width={950}
                        height={700}
                        className="size-14 rounded-full object-cover"
                      ></Image>
                    ) : (
                      <Image
                        src={nonUser}
                        alt="userImage"
                        width={56}
                        height={56}
                        className="size-14 rounded-full object-cover"
                      ></Image>
                    )}

                    <div>
                      <h1 className="text-lg font-medium text-primary-black">
                        {review?.user?.name || "Anonymous"}
                      </h1>
                      <Rating rating={review?.stars} className="w-24"></Rating>
                    </div>
                  </div>
                  <p className="text-primary-slate">
                    {calculateTime(review?.createdAt)}
                  </p>
                </div>
                <p className="mt-4 max-w-5xl break-words text-primary-slate">
                  {review?.text}
                </p>
              </div>
              <hr className="mt-5" />
            </div>
          ))}
          {reviews.length > 4 && (
            <div className="mt-5 flex justify-end gap-2">
              {showFeedbacks > 4 && (
                <Button
                  variant="outline"
                  className="rounded-full"
                  onClick={() => setShowFeedbacks(4)}
                >
                  Show less
                </Button>
              )}
              {showFeedbacks < reviews.length && (
                <Button
                  variant="outline"
                  className="rounded-full"
                  onClick={() => setShowFeedbacks(showFeedbacks + 4)}
                >
                  Show more
                </Button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomerFeedbacks;
