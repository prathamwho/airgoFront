import { useEffect, useState } from "react";
import { flightApi } from "../../services/api";

// --- DUMMY DATA FOR CARDS ---
// Economy has flights (including the scroll demo). 
// Upfront and Business are empty to trigger the new empty state UI.
const fareData = {
  Economy: [
    {
      id: 1, price: "101.53", type: "SAVER",
      baggage: ["7 Kgs Cabin Baggage", "15 Kgs Check-in Baggage"],
      flexCancel: { text: "Cancellation fee starts at EUR 45.59", sub: "(up to 3 hours before departure)", isPositive: false },
      flexDate: { text: "Date Change fee starts at EUR 27.35", sub: "(up to 3 hrs before departure)", isPositive: false },
      seats: { text: "Chargeable Seats", isPositive: false }, meals: { text: "Chargeable Meals", isPositive: false }
    },
    {
      id: 2, price: "105.17", type: "FARE BY MAKEMYTRIP",
      baggage: ["7 Kgs Cabin Baggage", "15 Kgs Check-in Baggage"],
      flexCancel: { text: "Cancellation fee starts at EUR 45.59", sub: "(up to 3 hours before departure)", isPositive: false },
      flexDate: { text: "Date Change fee starts at EUR 27.35", sub: "(up to 3 hrs before departure)", isPositive: false },
      seats: { text: "Chargeable Seats", isPositive: false }, meals: { text: "Chargeable Meals", isPositive: false }
    },
    {
      id: 3, price: "110.22", type: "FLEXI PLUS",
      baggage: ["7 Kgs Cabin Baggage", "15 Kgs Check-in Baggage"],
      flexCancel: { text: "Lower Cancellation fee starts at EUR 31.91", sub: "(up to 3 hours before departure)", isPositive: false },
      flexDate: { text: "Lower Date Change fee starts at EUR 9.11", sub: "(up to 3 hrs before departure)", isPositive: false },
      seats: { text: "Free Seats", isPositive: true }, meals: { text: "Complimentary Meals", isPositive: true }
    },
    {
      id: 4, price: "135.00", type: "SUPER FLEXI (SCROLL DEMO)",
      baggage: ["10 Kgs Cabin Baggage", "25 Kgs Check-in Baggage"],
      flexCancel: { text: "Zero Cancellation fee", sub: "(up to 2 hours before departure)", isPositive: true },
      flexDate: { text: "Zero Date Change fee", sub: "(up to 2 hrs before departure)", isPositive: true },
      seats: { text: "Premium Free Seats", isPositive: true }, meals: { text: "Gourmet Meals", isPositive: true }
    }
  ],
  Upfront: [],
  Business: []
};

function mapApiFare(fare) {
  return {
    id: fare.id,
    priceDisplay: fare.price?.formatted || 'EUR 101.53',
    type: fare.name?.toUpperCase() || 'SAVER',
    baggage: fare.baggage || ['7 Kgs Cabin Baggage', '15 Kgs Check-in Baggage'],
    flexCancel: { text: fare.flexibility?.cancellation || 'Cancellation fee applies', sub: '', isPositive: false },
    flexDate: { text: fare.flexibility?.dateChange || 'Date change fee applies', sub: '', isPositive: false },
    seats: { text: fare.included?.seats ? 'Free Seats' : 'Chargeable Seats', isPositive: Boolean(fare.included?.seats) },
    meals: { text: fare.included?.meals ? 'Complimentary Meals' : 'Chargeable Meals', isPositive: Boolean(fare.included?.meals) }
  }
}

function mapApiFaresToTabs(fares) {
  if (!fares?.length) return fareData
  return {
    Economy: fares.filter((fare) => fare.cabin === 'economy').map(mapApiFare),
    Upfront: fares.filter((fare) => fare.cabin === 'premium-economy').map(mapApiFare),
    Business: fares.filter((fare) => fare.cabin === 'business' || fare.cabin === 'first').map(mapApiFare),
  }
}

export default function FareOptionsModal({ isOpen = true, onClose, onBook, selectedFlight, isBooking = false }) {
  const [activeTab, setActiveTab] = useState("Economy");
  const [saved, setSaved] = useState(false);
  const [dynamicFareData, setDynamicFareData] = useState(fareData);

  useEffect(() => {
    if (!isOpen || !selectedFlight?.id) {
      setDynamicFareData(fareData);
      return undefined;
    }

    let isActive = true;
    flightApi.getFares(selectedFlight.id)
      .then((response) => {
        if (isActive) setDynamicFareData(mapApiFaresToTabs(response.fares));
      })
      .catch(() => {
        if (isActive) setDynamicFareData(fareData);
      });

    return () => {
      isActive = false;
    };
  }, [isOpen, selectedFlight]);

  if (!isOpen) return null;

  // Check if current tab has data
  const currentFares = dynamicFareData[activeTab] || [];
  const hasFares = currentFares.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 font-sans backdrop-blur-sm">
      
      {/* Modal Container */}
      <div className="flex max-h-[92vh] w-full max-w-[1050px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl">
        
        {/* Compact Header Section */}
        <div className="px-6 pt-5 pb-3 bg-white relative z-20">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-gray-900">Flight Details and Fare Options available for you!</h2>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Save fare option" onClick={() => setSaved((value) => !value)} className={`rounded-md border border-gray-200 p-1.5 transition-colors hover:bg-gray-50 ${saved ? 'bg-blue-50 text-blue-600' : 'text-gray-500'}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
              </button>
              <button type="button" onClick={onClose} className="rounded-md border border-gray-200 p-1.5 text-gray-500 transition-colors hover:bg-gray-50">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-y-1 text-xs font-medium text-gray-800">
            <span className="font-bold text-black text-sm">New Delhi (DEL)</span>
            <svg className="w-3 h-3 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            <span className="font-bold text-black text-sm mr-3">Bengaluru (BLR)</span>
            
            <div className="bg-blue-600 text-white p-0.5 rounded mr-1.5">
              <svg className="w-3 h-3 transform rotate-45" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
            </div>
            <span>IndiGo</span>
            <span className="mx-1.5 text-gray-400">•</span>
            <span>Thu, 18 Jun 26</span>
            <span className="mx-1.5 text-gray-400">•</span>
            <span className="text-gray-500">Departure at 23:30 • Arrival at 04:40 (+1 day)</span>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex min-h-0 flex-col px-6 pb-4">
          
          {/* TABS ROW */}
          <div className="relative mt-2 flex items-end overflow-x-auto">
            {/* The absolute continuous blue bottom line */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-600"></div>

            {/* Economy Tab */}
            <div 
              onClick={() => setActiveTab("Economy")}
              className={`flex-1 p-3 cursor-pointer relative z-10 transition-colors ${
                activeTab === "Economy" 
                  ? "bg-white border-t-2 border-l-2 border-r-2 border-blue-600 rounded-t-xl" 
                  : "bg-white border-b-2 border-transparent hover:bg-gray-50"
              }`}
              style={{ marginBottom: activeTab === "Economy" ? '0' : '2px' }}
            >
              <h3 className={`font-bold text-sm mb-0.5 ${activeTab === "Economy" ? "text-blue-600" : "text-gray-900"}`}>Economy</h3>
              <p className="text-xs font-semibold text-gray-800">Starting at EUR 101.53</p>
              <p className="text-[10px] text-gray-500 mt-0.5">Affordable fares & value for money</p>
              {activeTab === "Economy" && <div className="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-white"></div>}
            </div>

            {/* IndiGo Upfront Tab */}
            <div 
              onClick={() => setActiveTab("Upfront")}
              className={`flex-1 p-3 cursor-pointer relative z-10 transition-colors ${
                activeTab === "Upfront" 
                  ? "bg-white border-t-2 border-l-2 border-r-2 border-blue-600 rounded-t-xl" 
                  : "bg-[#f0f7ff] border-b-2 border-transparent hover:bg-blue-50/50"
              }`}
              style={{ marginBottom: activeTab === "Upfront" ? '0' : '2px' }}
            >
              <h3 className={`font-bold text-sm mb-0.5 ${activeTab === "Upfront" ? "text-blue-600" : "text-gray-900"}`}>IndiGo Upfront</h3>
              <p className="text-xs font-semibold text-gray-800">Starting at EUR 105.17</p>
              <p className="text-[10px] text-gray-500 mt-0.5">Front row comfortable seats + meals</p>
              {activeTab === "Upfront" && <div className="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-white"></div>}
            </div>

            {/* Business Stretch Tab */}
            <div 
              onClick={() => setActiveTab("Business")}
              className={`flex-1 p-3 cursor-pointer relative z-10 transition-colors ${
                activeTab === "Business" 
                  ? "bg-white border-t-2 border-l-2 border-r-2 border-blue-600 rounded-t-xl" 
                  : "bg-[#fdf7e7] border-b-2 border-transparent hover:bg-yellow-50/50"
              }`}
              style={{ marginBottom: activeTab === "Business" ? '0' : '2px' }}
            >
              <h3 className={`font-bold text-sm mb-0.5 ${activeTab === "Business" ? "text-blue-600" : "text-gray-900"}`}>Business Stretch</h3>
              <p className="text-xs font-semibold text-gray-800">Starting at EUR 110.22</p>
              <p className="text-[10px] text-gray-500 mt-0.5">Luxury experience with premium services</p>
              {activeTab === "Business" && <div className="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-white"></div>}
            </div>
          </div>

          {/* HORIZONTAL SCROLL CONTAINER OR EMPTY STATE */}
          {/* min-h-[400px] ensures the modal never shrinks when a tab is empty */}
          <div className="relative z-0 flex min-h-[360px] overflow-hidden rounded-b-xl border-b border-l border-r border-gray-200 bg-white">
            
            {hasFares ? (
              /* The scrollable flex track for active flights */
              <div className="flex overflow-x-auto w-full snap-x snap-mandatory hide-scrollbar">
                 {currentFares.map((fare, index) => (
                   <FareCard key={fare.id} data={fare} isLast={index === currentFares.length - 1} onBook={onBook} isBooking={isBooking} />
                 ))}
              </div>
            ) : (
              /* Consumer-Friendly Empty State */
              <div className="flex flex-col items-center justify-center w-full bg-gray-50/30">
                <div className="bg-gray-100 p-4 rounded-full mb-4 border border-gray-200">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                </div>
                <h4 className="text-gray-900 font-bold text-lg">No Fares Available</h4>
                <p className="text-gray-500 text-sm mt-1.5 text-center max-w-sm">
                  We couldn't find any available seats in the <span className="font-semibold text-gray-700">{activeTab}</span> class for this specific flight. Please explore other fare options.
                </p>
                <button 
                  onClick={() => setActiveTab("Economy")}
                  className="mt-6 px-6 py-2 bg-white border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors shadow-sm"
                >
                  View Economy Fares
                </button>
              </div>
            )}

          </div>

          {/* Compact Footer Area */}
          <div className="flex items-center justify-center mt-3 text-xs">
            <div className="flex items-center text-gray-500">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              Prices are per adult and include taxes & fees
            </div>
            <div className="mx-3 text-gray-300">|</div>
            <button type="button" disabled title="Fare rules will come from backend fare policy data" className="cursor-not-allowed font-semibold text-blue-600 opacity-60">Fare rules & conditions</button>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- DYNAMIC CARD COMPONENT ---
function FareCard({ data, isLast, onBook, isBooking }) {
  return (
    <div className={`p-4 flex flex-col snap-start shrink-0 w-[33.33%] min-w-[280px] bg-white ${!isLast ? 'border-r border-gray-200' : ''}`}>
      
      {/* Price Header */}
      <div className="mb-4">
        <div className="flex items-baseline gap-1.5">
          <span className="text-xl font-bold text-gray-900">{data.priceDisplay || `EUR ${data.price}`}</span>
          <span className="text-[10px] font-medium text-gray-500">per adult</span>
        </div>
        <p className="text-[10px] font-bold text-gray-500 mt-0.5 tracking-wider uppercase">{data.type}</p>
      </div>

      {/* Details Sections - Aggressively tightened spacing */}
      <div className="space-y-4 flex-1">
        
        {/* Baggage */}
        <div>
          <h4 className="text-xs font-bold text-gray-900 mb-1.5">Baggage</h4>
          <ul className="space-y-1 text-xs text-gray-700">
            {data.baggage.map((bag, i) => (
              <li key={i} className="flex items-start gap-1.5"><CheckIcon /> {bag}</li>
            ))}
          </ul>
        </div>
        
        {/* Flexibility */}
        <div>
          <h4 className="text-xs font-bold text-gray-900 mb-1.5">Flexibility</h4>
          <ul className="space-y-2 text-xs text-gray-700">
            <li className="flex items-start gap-1.5">
              {data.flexCancel.isPositive ? <CheckIcon/> : <MinusIcon />} 
              <span className="leading-tight">{data.flexCancel.text}<br/><span className="text-[10px] text-gray-500">{data.flexCancel.sub}</span></span>
            </li>
            <li className="flex items-start gap-1.5">
              {data.flexDate.isPositive ? <CheckIcon/> : <MinusIcon />}
              <span className="leading-tight">{data.flexDate.text}<br/><span className="text-[10px] text-gray-500">{data.flexDate.sub}</span></span>
            </li>
          </ul>
        </div>
        
        {/* Seats, Meals & More */}
        <div>
          <h4 className="text-xs font-bold text-gray-900 mb-1.5">Seats, Meals & More</h4>
          <ul className="space-y-1 text-xs text-gray-700">
            <li className="flex items-center gap-1.5">{data.seats.isPositive ? <CheckIcon/> : <MinusIcon />} {data.seats.text}</li>
            <li className="flex items-center gap-1.5">{data.meals.isPositive ? <CheckIcon/> : <MinusIcon />} {data.meals.text}</li>
          </ul>
        </div>
      </div>

      {/* Compact Book Button */}
      <button
        type="button"
        disabled={isBooking}
        onClick={() => onBook?.(data)}
        className="w-full mt-4 bg-[#0057E7] hover:bg-blue-700 text-white font-semibold py-2 text-sm rounded-lg transition-colors shadow-sm"
      >
        {isBooking ? 'Booking...' : 'Book Now'}
      </button>
    </div>
  );
}

// --- MICRO ICONS ---
function CheckIcon() {
  return (
    <div className="w-3.5 h-3.5 mt-[2px] rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
      <svg className="w-2.5 h-2.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
    </div>
  );
}

function MinusIcon() {
  return (
    <div className="w-3.5 h-3.5 mt-[2px] rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
      <svg className="w-2.5 h-2.5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M20 12H4" /></svg>
    </div>
  );
}
