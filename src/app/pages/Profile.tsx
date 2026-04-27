import { useApp } from '../context/AppContext';

export function Profile() {
  const { userProfile, dietaryPreferences, togglePreference } = useApp();

  const preferences = [
    { key: 'vegan', label: 'Vegan' },
    { key: 'gluten-free', label: 'Gluten Free' },
    { key: 'dairy-free', label: 'Dairy Free' },
    { key: 'low-sugar', label: 'Low Sugar' },
    { key: 'low-sodium', label: 'Low Sodium' },
    { key: 'high-protein', label: 'High Protein' },
    { key: 'keto-friendly', label: 'Keto Friendly' },
    { key: 'paleo', label: 'Paleo' },
    { key: 'organic', label: 'Organic' },
    { key: 'whole-grain', label: 'Whole Grain' },
  ];

  return (
    <div className="min-h-screen bg-[#F2F4FC] pt-14">
      <div className="max-w-md mx-auto px-6 py-8">
        <div className="bg-white border border-[#1A1A1A]/10 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-4">
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              className="w-20 h-20 rounded-full object-cover"
            />
            <div className="flex-1">
              <h2 className="text-[#1A1A1A] tracking-tight">{userProfile.name}</h2>
              <p className="text-[#71717A] text-sm mt-1">{userProfile.email}</p>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-[#1A1A1A] tracking-wide px-1">Dietary Preferences</h3>
        </div>

        <div className="space-y-2">
          {preferences.map(({ key, label }) => (
            <div
              key={key}
              className="bg-white border border-[#1A1A1A]/10 rounded-xl p-4 flex items-center justify-between"
            >
              <span className="text-[#1A1A1A] tracking-tight">{label}</span>
              <button
                onClick={() => togglePreference(key)}
                className={`relative w-12 h-7 rounded-full transition-colors ${
                  dietaryPreferences[key] ? 'bg-[#0A5C29]' : 'bg-[#F5F5F7]'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${
                    dietaryPreferences[key] ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
