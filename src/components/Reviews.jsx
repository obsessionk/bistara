import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Emily Rodriguez",
    role: "Bride",
    avatar: "https://i.pravatar.cc/50?img=47",
    rating: 5,
    text: "Sarah made me feel absolutely stunning on my wedding day! Her attention to detail and ability to enhance my natural features was incredible. The makeup lasted all day and looked flawless in every photo.",
  },
  {
    id: 2,
    name: "Sophia Turner",
    role: "Model",
    avatar: "https://i.pravatar.cc/50?img=48",
    rating: 5,
    text: "The look Sarah created for my editorial shoot was breathtaking. She has a true gift for artistry and color. I received so many compliments, and the photos came out stunning.",
  },
  {
    id: 3,
    name: "Jessica Lee",
    role: "Event Guest",
    avatar: "https://i.pravatar.cc/50?img=49",
    rating: 4,
    text: "I booked Sarah for a special event and she exceeded my expectations. I felt glamorous and confident all night. I’ll definitely book her again!",
  },
];

export default function Reviews() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" className="py-16 bg-white text-center">
      <h2 className="text-3xl font-light">
        Client <span className="text-red-600 font-semibold">Reviews</span>
      </h2>
      <p className="text-gray-500 mt-2 mb-8">
        Hear what our clients say about their experience with Bistara
      </p>

      <div className="relative max-w-3xl mx-auto">
        {/* Review Card */}
        <div className="bg-red-50 p-8 rounded-2xl shadow-md">
          {/* Stars */}
          <div className="flex justify-center mb-4">
            {Array.from({ length: reviews[current].rating }).map((_, i) => (
              <Star key={i} className="text-yellow-500 fill-yellow-500 w-5 h-5" />
            ))}
          </div>

          {/* Text */}
          <p className="text-gray-700 italic mb-6">
            "{reviews[current].text}"
          </p>

          {/* User */}
          <div className="flex items-center justify-center gap-3">
            <img
              src={reviews[current].avatar}
              alt={reviews[current].name}
              className="w-10 h-10 rounded-full"
            />
            <div className="text-left">
              <p className="font-semibold">{reviews[current].name}</p>
              <p className="text-sm text-gray-500">{reviews[current].role}</p>
            </div>
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-[-2.5rem] transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-[-2.5rem] transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2"
        >
          <ChevronRight />
        </button>

        {/* Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full ${
                i === current ? "bg-red-500" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
