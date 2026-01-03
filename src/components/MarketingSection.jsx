import { motion } from 'framer-motion';

const MARKETING_CHANNELS = [
  { id: 'word_of_mouth', label: 'Word of mouth / referrals' },
  { id: 'google_organic', label: 'Google (organic)' },
  { id: 'google_ads', label: 'Google Ads' },
  { id: 'facebook_instagram', label: 'Facebook/Instagram' },
  { id: 'checkatrade_bark', label: 'Checkatrade / Bark / MyBuilder' },
  { id: 'flyers_local', label: 'Flyers / local ads' },
  { id: 'other', label: 'Other' },
];

export default function MarketingSection({
  marketingChannels,
  onMarketingChannelsChange,
  enquiriesPerMonth,
  onEnquiriesPerMonthChange,
  closeRate,
  onCloseRateChange,
  industryCloseRate,
  otherChannel,
  onOtherChannelChange,
}) {
  const handleChannelToggle = (channelId) => {
    if (channelId === 'other') {
      onMarketingChannelsChange(
        marketingChannels.includes('other')
          ? marketingChannels.filter(c => c !== 'other')
          : [...marketingChannels, 'other']
      );
    } else {
      onMarketingChannelsChange(
        marketingChannels.includes(channelId)
          ? marketingChannels.filter(c => c !== channelId)
          : [...marketingChannels, channelId]
      );
    }
  };

  const closeRateComparison = industryCloseRate && closeRate
    ? closeRate >= industryCloseRate
    : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 hover:border-purple-600/50 transition-colors"
    >
      <h2 className="text-2xl font-bold mb-2 text-white">
        Section C: Current Marketing & Sales
      </h2>
      
      {/* Question 7: Marketing Channels */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-3">
          Where do your current customers find you right now?
        </label>
        <div className="space-y-2">
          {MARKETING_CHANNELS.map((channel) => (
            <label
              key={channel.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-700 hover:border-gray-600 cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                checked={marketingChannels.includes(channel.id)}
                onChange={() => handleChannelToggle(channel.id)}
                className="w-5 h-5 text-purple-600 bg-gray-800 border-gray-700 rounded focus:ring-purple-500 focus:ring-2"
              />
              <span className="text-gray-300">{channel.label}</span>
            </label>
          ))}
        </div>
        {marketingChannels.includes('other') && (
          <input
            type="text"
            value={otherChannel || ''}
            onChange={(e) => onOtherChannelChange(e.target.value)}
            placeholder="Specify other channel..."
            className="w-full mt-3 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          />
        )}
      </div>

      {/* Question 8: Enquiries Per Month */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          How many enquiries or quote requests do you get per month?
        </label>
        <input
          type="number"
          value={enquiriesPerMonth || ''}
          onChange={(e) => onEnquiriesPerMonthChange(parseInt(e.target.value) || 0)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          placeholder="0"
          min="0"
        />
      </div>

      {/* Question 9: Close Rate */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-300">
            Out of 10 quotes you give, how many do you typically win?
          </label>
          <span className="text-lg font-bold text-purple-400">
            {closeRate || 0}/10
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          step="1"
          value={closeRate || 0}
          onChange={(e) => onCloseRateChange(parseInt(e.target.value))}
          className="slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0/10</span>
          <span>10/10</span>
        </div>
        {closeRate > 0 && (
          <div className="mt-4">
            <p className="text-sm text-gray-400 mb-1">
              Close rate: <span className="text-purple-400 font-bold">{(closeRate * 10).toFixed(0)}%</span>
            </p>
            {industryCloseRate && (
              <p className="text-xs text-gray-500">
                Industry average is {industryCloseRate}% - you're {closeRateComparison ? 'above' : 'below'} average
              </p>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

