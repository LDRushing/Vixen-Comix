import { KOFI_URL, REDBUBBLE_URL } from "./lib/links.js";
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
    },
    {
      title: "Fire and Water", 
      description: "A bold attempt at a piece that relies less on linework, and more on shading and color choices. I'd been meaning to make a sweet piece with Vera and Sal for a long time anyway; nothing like the juxtaposition of fire and water.",
      image: "https://64.media.tumblr.com/9661f8f3756dbfa92d5c98ca6f24ccd5/e38e1ca76254da69-4a/s1280x1920/f221579b7dc1ad607946f6c0f10f820d63741eb1.jpg"
    },
    {
      title: "Springtime",
      description: "A Spring-themed piece I made in 2022, featuring Lili!",
      image: "https://64.media.tumblr.com/fe1f93602d46dc128be63e937551f61e/4ec6d73f443b9158-d1/s1280x1920/2cb564ceb9a3eeaa1185a52f5595336dd9d6938f.jpg"
    },
    {
      title: "Aloysius Looking Over a Law",
      description: "When Al isn't targeting innocents and causing trouble, he's sometimes found in his big, comfy chair reviewing potential laws, complete with a jar of sweets (of course!).",
      image: "https://64.media.tumblr.com/d8eee1f1ffed6305e77d5ee4bb549d9f/77c10aefd671675e-de/s1280x1920/61d01e73ffdcfc0ae2dd031bc5f0b4834d243974.jpg"
    },
    {
      title: "Dawn of March",
      description: "It is March 1st. The little maiden surveys the Isle of Dargan and beholds a glorious sunrise. Truly Spring is right around the corner.",
      image: "https://64.media.tumblr.com/4dd18b51ccd75a579567a8bb6f1ab56c/58c585024df93792-2f/s500x750/dd9916b10d7dd5c13ca466496dfeb29751d2df24.jpg"
    },
    {
      title: "The Eucharist",
      description: "I usually don't share my therapy art, but this is a piece I'm particularly proud of: A depiction of The Lord's Supper, also known as 'Communion', 'The Eucharist', and 'The Last Supper'.",
      image: "https://64.media.tumblr.com/a9c709dfb7c9c19d0dcce3045d363849/5109e5ba7b19623a-f5/s2048x3072/2bcf6b7fd50b7124b124f96f69e8041ce989308f.jpg"
    }
  ];
  const isComingSoon = prints.length === 0;
  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-4">Vixen Prints Gallery</h2>
      <p className="text-center mb-10 text-gray-600 max-w-2xl mx-auto">
        Browse my current collection of artwork from Vixen Comix. Enjoy our gallery!
      </p>
      <div className="shop-links">
        <a href={REDBUBBLE_URL} target="_blank" rel="noopener noreferrer" className="hub-btn">
          Buy prints on Redbubble
        </a>
        <a href={KOFI_URL} target="_blank" rel="noopener noreferrer" className="hub-btn">
          Support me on Ko-fi
        </a>
      </div>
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
