import { useEffect, useState } from "react";
import { airportApi } from "../../services/api";

export default function LocationPicker({ mode = 'from', onSelect }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [backendResults, setBackendResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (searchTerm.trim().length < 2) {
      setBackendResults([]);
      setIsSearching(false);
      return undefined;
    }

    const timer = window.setTimeout(async () => {
      try {
        setIsSearching(true);
        const response = await airportApi.search(searchTerm.trim());
        setBackendResults(response.items || []);
      } catch {
        setBackendResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => window.clearTimeout(timer);
  }, [searchTerm]);

  return (
    <div className="w-[400px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 flex flex-col font-sans overflow-hidden">
      {/* Header & Input */}
      <div className="p-4 pb-2">
        <h2 className="text-blue-600 font-semibold mb-3">{mode === 'to' ? 'To' : 'From'}</h2>
        <div className="relative flex items-center border border-blue-400 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-100 transition-shadow">
          <svg className="w-5 h-5 text-gray-400 ml-3 absolute" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            className="w-full py-3 pl-10 pr-10 outline-none text-gray-800 placeholder-gray-400 font-medium"
            placeholder={mode === 'to' ? 'Where are you flying to?' : 'Where are you flying from?'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm("")} className="absolute right-3 text-gray-400 hover:text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          )}
        </div>
      </div>

      {/* Dynamic Content Body */}
      <div className="flex-1 overflow-y-auto max-h-[450px]">
        {backendResults.length ? (
          <div className="p-4 pt-2">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Top results</h3>
            {backendResults.map((apt) => (
              <button type="button" key={apt.id} onClick={() => onSelect?.({ city: apt.city, code: apt.code, airport: apt.airport })} className="flex w-full items-center bg-gray-50/50 p-3 rounded-xl mb-2 hover:bg-gray-100 cursor-pointer text-left">
                <div className="bg-blue-50 text-blue-600 font-bold rounded-lg px-3 py-2 text-sm mr-4">{apt.code}</div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{apt.city}, {apt.country}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{apt.airport}</p>
                </div>
              </button>
            ))}
          </div>
        ) : searchTerm.trim().length >= 2 && isSearching ? (
          <div className="p-4 pt-2">
            <div className="h-16 animate-pulse rounded-xl bg-blue-50" />
            <div className="mt-3 h-16 animate-pulse rounded-xl bg-blue-50" />
          </div>
        ) : searchTerm.toLowerCase() === "del" ? (
          /* Search Results View (Screenshot Right) */
          <div className="p-4 pt-2">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Top result</h3>
            <button type="button" onClick={() => onSelect?.({ city: 'New Delhi', code: 'DEL', airport: 'Indira Gandhi International Airport' })} className="flex w-full items-center bg-gray-50/50 p-3 rounded-xl mb-4 hover:bg-gray-100 cursor-pointer text-left">
              <div className="bg-blue-50 text-blue-600 font-bold rounded-lg px-3 py-2 text-sm mr-4">DEL</div>
              <div>
                <p className="font-bold text-gray-900 text-sm">New Delhi, India</p>
                <p className="text-xs text-gray-500 mt-0.5">Indira Gandhi International Airport</p>
              </div>
            </button>

            <div className="flex justify-between items-center mb-3 mt-5">
              <div className="flex items-center gap-1">
                <h3 className="text-sm font-bold text-gray-900">Nearby airports</h3>
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <span className="text-xs text-blue-600 font-medium">Within 200 km</span>
            </div>

            {[
              { code: 'HDO', city: 'Hindan Airport', sub: 'Ghaziabad, India', dist: '29 km' },
              { code: 'DXN', city: 'Noida International Airport', sub: 'Noida, India', dist: '65 km' },
              { code: 'JAI', city: 'Jaipur International Airport', sub: 'Jaipur, India', dist: '233 km' }
            ].map((apt, idx) => (
              <button type="button" key={idx} onClick={() => onSelect?.({ city: apt.city, code: apt.code, airport: apt.sub })} className="flex w-full items-center justify-between p-2 mb-1 hover:bg-gray-50 rounded-lg cursor-pointer text-left">
                <div className="flex items-center">
                  <div className="bg-blue-50 text-blue-500 rounded-lg p-2 mr-4">
                    <svg className="w-5 h-5 transform -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  </div>
                  <span className="font-bold text-gray-900 text-sm w-10">{apt.code}</span>
                  <div className="ml-2">
                    <p className="font-semibold text-gray-800 text-sm">{apt.city}</p>
                    <p className="text-xs text-gray-400">{apt.sub}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{apt.dist}</span>
              </button>
            ))}

            <h3 className="text-sm font-bold text-gray-900 mb-3 mt-5">Suggestions</h3>
            {['Delhi, India', 'Dalian, China', 'Del Rio, United States', 'Dusseldorf, Germany', 'Dehradun, India'].map((sug, idx) => (
              <button type="button" key={idx} onClick={() => onSelect?.({ city: sug, code: ['DEL','DLC','DEL','DUS','DED'][idx], airport: sug })} className="flex w-full items-center p-2 mb-1 hover:bg-gray-50 rounded-lg cursor-pointer text-left">
                <div className="bg-blue-50 text-blue-500 font-bold rounded-lg px-2 py-1.5 text-xs mr-4">{['DEL','DLC','DEL','DUS','DEL'][idx]}</div>
                <p className="text-sm font-semibold text-gray-800">{sug}</p>
              </button>
            ))}
          </div>
        ) : (
          /* Popular Searches View (Screenshot Left) */
          <div className="p-4 pt-2">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-gray-900">Popular searches</h3>
              <button type="button" disabled title="Full airport directory will come from the backend" className="cursor-not-allowed text-sm font-medium text-blue-600 opacity-60">View all</button>
            </div>

            {[
              { code: 'DEL', city: 'New Delhi, India', sub: 'Indira Gandhi International Airport' },
              { code: 'BOM', city: 'Mumbai, India', sub: 'Chhatrapati Shivaji International Airport' },
              { code: 'BLR', city: 'Bengaluru, India', sub: 'Kempegowda International Airport' },
              { code: 'HYD', city: 'Hyderabad, India', sub: 'Rajiv Gandhi International Airport' },
              { code: 'DXB', city: 'Dubai, UAE', sub: 'Dubai International Airport' },
              { code: 'BKK', city: 'Bangkok, Thailand', sub: 'Suvarnabhumi Airport' }
            ].map((apt, idx) => (
              <button type="button" key={idx} onClick={() => onSelect?.({ city: apt.city, code: apt.code, airport: apt.sub })} className="flex w-full items-center p-3 mb-2 hover:bg-gray-50 rounded-xl cursor-pointer border-b border-gray-50 last:border-0 text-left">
                <div className="bg-blue-50 text-blue-600 font-bold rounded-lg px-3 py-2 text-sm mr-4 w-14 text-center">{apt.code}</div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{apt.city}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{apt.sub}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 p-4">
        <div className="flex items-center">
          <div className="bg-white p-2 rounded-full shadow-sm mr-3">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
          </div>
          <div>
            <p className="font-semibold text-gray-800 text-sm">Can't find your airport?</p>
            <p className="text-xs text-gray-500 mt-0.5">Search by city, airport name or code</p>
          </div>
        </div>
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
      </div>
    </div>
  );
}
