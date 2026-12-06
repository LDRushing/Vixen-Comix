const MISSING_IMAGE = "/placeholders/page-missing.svg";

export default function Prints() {
  const prints = [
    {
      title: "Halloween 2022",
      description: "A Halloween-themed print featuring Amanda and Lili under the moonlight.",
      image: "https://64.media.tumblr.com/8af62a01767a5aebfb90bc125e7f0df0/9d59f92447e2c115-a7/s1280x1920/ab001d2a6aed9edf36d42254a3f8675318f44796.jpg"
    },
    {
      title: "Solitaire",
      description: "Inspired by 'Solitaire' by Marina and the Diamonds, here we see Eirian Glas Dragone, Queen of the Fae Animals.",
      image: "https://64.media.tumblr.com/783bb62f19f584610f00b796e6be16e1/157c0b11a5a0e3b2-20/s1280x1920/e897e4735f3609fc629f3660d9f6116fb240c54c.jpg"
    },
    {
      title: "Fifth Anniversary Print",
      description: "The official print to commemorate the fifth anniversary of The Vale of Wales.",
      image: "https://64.media.tumblr.com/4053c31669414ec279683563687af345/157c0b11a5a0e3b2-7e/s1280x1920/53b7fc4536d96d34c89ea390180acad6d440b9de.png"
    },
    {
      title: "Elen of the Ways",
      description: "Inspired by Queen Elen from the Mabinogion, Elen of the Ways is the paver of roads and a supporting character in The Vale of Wales.",
      image: "https://64.media.tumblr.com/9ac8bcd63da5c7f089431e7dda6b73f3/157c0b11a5a0e3b2-94/s1280x1920/ea5072e4b101dec914187176c9e580e2dc28ac1e.jpg"
    },
    {
      title: "Mabb and Little Amanda",
      description: "A piece I made for my workplace's art show in 2023, with my Faerie Queen Mabb and our little heroine.",
      image: "https://64.media.tumblr.com/cc40dec319046be277b014e94f1a5eb5/157c0b11a5a0e3b2-d3/s1280x1920/909d13545bc83c7da6ef8698a2e9d5a289b736ea.jpg"
    }
  ];
  const isComingSoon = prints.length === 0;
  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-4">Vixen Prints Gallery</h2>
      <p className="text-center mb-10 text-gray-600 max-w-2xl mx-auto">
        Browse the current collection of artwork from Vixen Comix. Enjoy our gallery!
      </p>
      {isComingSoon ? (
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-8 text-center border-t-4 border-purple-600">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Gallery Coming Soon</h3>
          <p className="text-gray-600 mb-6">Artwork is being prepared for the gallery. Check back soon for new prints.</p>
          <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold">
            Gallery Launching Soon
          </div>
        </div>
      ) : (
        <div className="prints-grid">
          {prints.map((print, index) => (
            <div key={index} className="print-card">
              {print.image ? (
                <img
                  src={print.image}
                  alt={print.title}
                  className="print-card-image"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = MISSING_IMAGE;
                  }}
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                  Image coming soon
                </div>
              )}
              <div className="print-card-text">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{print.title}</h3>
                <p className="text-gray-600">{print.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
