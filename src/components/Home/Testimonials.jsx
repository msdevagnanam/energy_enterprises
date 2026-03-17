import { useEffect, useRef } from "react";

export default function Testimonials() {

  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;

    const interval = setInterval(() => {
      if (container) {

        const maxScroll = container.scrollWidth - container.clientWidth;

        if (container.scrollLeft < maxScroll) {
          container.scrollBy({
            left: container.clientWidth,
            behavior: "smooth"
          });
        } else {
          clearInterval(interval);
        }

      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-blue-50 py-20">

      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <h2 className="text-center text-3xl font-bold text-blue-700 mb-12">
          What Our Customers Say
        </h2>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth"
        >

          {/* Testimonial 1 */}
          <div className="min-w-full sm:min-w-[80%] md:min-w-[48%] bg-white p-6 shadow-lg rounded-xl">

            <div className="flex justify-between items-start">

              <div className="flex flex-col items-center text-center">
                <img
                  src="/images/user1.png"
                  alt="Customer"
                  className="w-16 h-16 rounded-full object-cover"
                />

                <h4 className="mt-2 font-semibold text-blue-700">
                  Ramesh
                </h4>
              </div>

              <div className="text-blue-600 text-lg">
                ★★★★★
              </div>

            </div>

            <p className="text-gray-600 italic mt-4">
"Excellent water purifier service with professional installation. 
The water quality has improved a lot and our family feels much safer 
drinking it every day."            </p>

          </div>

          {/* Testimonial 2 */}
          <div className="min-w-full sm:min-w-[80%] md:min-w-[48%] bg-white p-6 shadow-lg rounded-xl">

            <div className="flex justify-between items-start">

              <div className="flex flex-col items-center text-center">
                <img
                  src="/images/user2.png"
                  alt="Customer"
                  className="w-16 h-16 rounded-full object-cover"
                />

                <h4 className="mt-2 font-semibold text-blue-700">
                  Priya
                </h4>
              </div>

              <div className="text-blue-600 text-lg">
                ★★★★★
              </div>

            </div>

            <p className="text-gray-600 italic mt-4">
"Very reliable RO system and great customer support. 
The team explained everything clearly and the installation 
was quick and hassle-free."            </p>

          </div>

          {/* Testimonial 3 */}
          <div className="min-w-full sm:min-w-[80%] md:min-w-[48%] bg-white p-6 shadow-lg rounded-xl">

            <div className="flex justify-between items-start">

              <div className="flex flex-col items-center text-center">
                <img
                  src="/images/user3.png"
                  alt="Customer"
                  className="w-16 h-16 rounded-full object-cover"
                />

                <h4 className="mt-2 font-semibold text-blue-700">
                  Arun
                </h4>
              </div>

              <div className="text-blue-600 text-lg">
                ★★★★★
              </div>

            </div>

            <p className="text-gray-600 italic mt-4">
"Affordable price with high-quality performance. 
The purifier works perfectly and the water tastes clean 
and fresh every time."            </p>

          </div>

          {/* Testimonial 4 */}
          <div className="min-w-full sm:min-w-[80%] md:min-w-[48%] bg-white p-6 shadow-lg rounded-xl">

            <div className="flex justify-between items-start">

              <div className="flex flex-col items-center text-center">
                <img
                  src="/images/user4.png"
                  alt="Customer"
                  className="w-16 h-16 rounded-full object-cover"
                />

                <h4 className="mt-2 font-semibold text-blue-700">
                  Kavitha
                </h4>
              </div>

              <div className="text-blue-600 text-lg">
                ★★★★★
              </div>

            </div>

            <p className="text-gray-600 italic mt-4">
"Fast installation and excellent service from the team. 
The purifier is working smoothly and we are very satisfied 
with the overall quality."            </p>

          </div>

        </div>

      </div>

    </div>
  );
}