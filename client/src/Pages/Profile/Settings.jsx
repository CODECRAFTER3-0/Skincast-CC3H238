import React, { useState, useRef, useEffect } from 'react';
import api from '../../utils/axios';
import { toast } from 'sonner';

const Settings = () => {
  const loadProfile = () => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : {
      location: '',
      skinType: '',
      budget: '',
      concerns: [],
      productGoals: [],   // ✅ fixed: was 'goals'
      productGoal: [],    // ✅ add this for API compatibility
      gender: '',
      category: '',
    };
  };

  const [profile, setProfile] = useState(loadProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Dropdown states
  const [showSkinType, setShowSkinType] = useState(false);
  const [showConcerns, setShowConcerns] = useState(false);
  const [showGoals, setShowGoals] = useState(false);

  // Custom value states
  const [customSkinType, setCustomSkinType] = useState('');
  const [customConcern, setCustomConcern] = useState('');
  const [customGoal, setCustomGoal] = useState('');

  // Add mode states
  const [isAddingSkinType, setIsAddingSkinType] = useState(false);
  const [isAddingCustomConcern, setIsAddingCustomConcern] = useState(false);
  const [isAddingCustomGoal, setIsAddingCustomGoal] = useState(false);

  const skinTypeRef = useRef(null);
  const concernsRef = useRef(null);
  const goalsRef = useRef(null);

  // Options
  const skinTypesList = [
    { value: 'dry', label: 'Dry Skin', desc: 'Tight, flaky, rough' },
    { value: 'oily', label: 'Oily Skin', desc: 'Shiny, large pores' },
    { value: 'combination', label: 'Combination', desc: 'Oily T‑zone, dry cheeks' },
    { value: 'normal', label: 'Normal', desc: 'Balanced, few issues' },
    { value: 'sensitive', label: 'Sensitive', desc: 'Reactive, easily irritated' }
  ];

  const concernsList = [
    { value: 'acne', label: 'Acne', desc: 'Pimples, breakouts' },
    { value: 'aging', label: 'Anti-Aging', desc: 'Wrinkles, fine lines' },
    { value: 'pigmentation', label: 'Pigmentation', desc: 'Dark spots, uneven tone' },
    { value: 'dryness', label: 'Dryness', desc: 'Dehydrated, flaky' },
    { value: 'oiliness', label: 'Oiliness', desc: 'Excess sebum' },
    { value: 'dullness', label: 'Dullness', desc: 'Lack of glow' }
  ];

  const goalsList = [
    { value: 'hydration', label: 'Hydration', desc: 'Plump, dewy skin' },
    { value: 'brightening', label: 'Brightening', desc: 'Even, glowing skin' },
    { value: 'firming', label: 'Firming', desc: 'Tight, lifted skin' },
    { value: 'soothing', label: 'Soothing', desc: 'Calm, less redness' },
    { value: 'protection', label: 'Protection', desc: 'Barrier repair' },
    { value: 'clear-skin', label: 'Clear Skin', desc: 'Acne-free' }
  ];

  const categoryOptions = [
    { value: 'skin care', label: 'Skin Care' },
    { value: 'hair care', label: 'Hair Care' },
  ];

  // Helper function to safely get goals array
  const getGoalsArray = () => {
    return profile.productGoals || profile.productGoal || [];
  };

  // Helper function to safely set goals
  const setGoalsArray = (newGoals) => {
    setProfile(prev => ({ 
      ...prev, 
      productGoals: newGoals,
      productGoal: newGoals 
    }));
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (skinTypeRef.current && !skinTypeRef.current.contains(event.target)) {
        setShowSkinType(false);
        setIsAddingSkinType(false);
      }
      if (concernsRef.current && !concernsRef.current.contains(event.target)) {
        setShowConcerns(false);
        setIsAddingCustomConcern(false);
      }
      if (goalsRef.current && !goalsRef.current.contains(event.target)) {
        setShowGoals(false);
        setIsAddingCustomGoal(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/api/user/profile");
        console.log("Fetched profile:", res.data);
        
        const profileData = res.data.data || res.data;
        
        // Safely extract arrays
        const concernsArray = profileData.concerns || [];
        const goalsArray = profileData.productGoal || profileData.productGoals || [];
        
        setProfile({
          location: profileData.location || '',
          skinType: profileData.skinType || '',
          budget: profileData.budget || '',
          concerns: concernsArray,
          productGoals: goalsArray,
          productGoal: goalsArray,
          gender: profileData.gender || '',
          category: profileData.category || '',
        });

        localStorage.setItem("userProfile", JSON.stringify({
          location: profileData.location || '',
          skinType: profileData.skinType || '',
          budget: profileData.budget || '',
          concerns: concernsArray,
          productGoals: goalsArray,
          gender: profileData.gender || '',
          category: profileData.category || '',
        }));
      } catch (err) {
        console.log("Error fetching profile:", err);
        const saved = localStorage.getItem("userProfile");
        if (saved) {
          const savedProfile = JSON.parse(saved);
          setProfile({
            ...savedProfile,
            productGoals: savedProfile.productGoals || savedProfile.productGoal || [],
            productGoal: savedProfile.productGoals || savedProfile.productGoal || [],
          });
        }
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleBudgetChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^\d+$/.test(value)) {
      setProfile(prev => ({ ...prev, budget: value }));
    }
  };

  const incrementBudget = () => {
    const current = parseInt(profile.budget) || 0;
    setProfile(prev => ({ ...prev, budget: (current + 100).toString() }));
  };

  const decrementBudget = () => {
    const current = parseInt(profile.budget) || 0;
    const newVal = Math.max(0, current - 100);
    setProfile(prev => ({ ...prev, budget: newVal.toString() }));
  };

  const handleSkinTypeToggle = (value) => {
    setProfile(prev => ({ ...prev, skinType: value }));
    setShowSkinType(false);
  };

  const handleCategoryChange = (e) => {
    setProfile(prev => ({ ...prev, category: e.target.value }));
  };

  const handleConcernToggle = (concernValue) => {
    setProfile(prev => {
      const currentConcerns = prev.concerns || [];
      const updated = currentConcerns.includes(concernValue)
        ? currentConcerns.filter(c => c !== concernValue)
        : [...currentConcerns, concernValue];
      return { ...prev, concerns: updated };
    });
  };

  const handleGoalToggle = (goalValue) => {
    setProfile(prev => {
      const currentGoals = prev.productGoals || prev.productGoal || [];
      const updated = currentGoals.includes(goalValue)
        ? currentGoals.filter(g => g !== goalValue)
        : [...currentGoals, goalValue];
      return { 
        ...prev, 
        productGoals: updated,
        productGoal: updated 
      };
    });
  };

  const addCustomSkinType = () => {
    if (customSkinType.trim()) {
      setProfile(prev => ({ ...prev, skinType: customSkinType.trim() }));
      setCustomSkinType('');
      setIsAddingSkinType(false);
      setShowSkinType(false);
    }
  };

  const addCustomConcern = () => {
    if (customConcern.trim()) {
      const currentConcerns = profile.concerns || [];
      if (!currentConcerns.includes(customConcern.trim())) {
        setProfile(prev => ({ 
          ...prev, 
          concerns: [...(prev.concerns || []), customConcern.trim()] 
        }));
        setCustomConcern('');
        setIsAddingCustomConcern(false);
      }
    }
  };

  const addCustomGoal = () => {
    if (customGoal.trim()) {
      const currentGoals = profile.productGoals || profile.productGoal || [];
      if (!currentGoals.includes(customGoal.trim())) {
        const newGoals = [...currentGoals, customGoal.trim()];
        setProfile(prev => ({ 
          ...prev, 
          productGoals: newGoals,
          productGoal: newGoals
        }));
        setCustomGoal('');
        setIsAddingCustomGoal(false);
      }
    }
  };

  const handleSave = async () => {
    try {
      const updatedProfile = {
        location: profile.location,
        skinType: profile.skinType,
        budget: profile.budget,
        concerns: profile.concerns || [],
        productGoal: profile.productGoals[0] || profile.productGoal || [],
        gender: profile.gender,
        category: profile.category,
      };

      const res = await api.put("/api/user/update-profile", updatedProfile);

      setProfile({
        ...res.data,
        productGoals: res.data.productGoal || res.data.productGoals || [],
        productGoal: res.data.productGoal || res.data.productGoals || [],
      });

      localStorage.setItem("userProfile", JSON.stringify({
        ...res.data,
        productGoals: res.data.productGoal || res.data.productGoals || [],
      }));

      setIsEditing(false);
      setShowSuccess(true);
      toast.success("Profile updated successfully ✅");

      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.log("Update error:", err);
      toast.error(err.response?.data?.message || "Failed to update profile");
    }
  };

  const handleCancel = () => {
    const saved = loadProfile();
    setProfile({
      ...saved,
      productGoals: saved.productGoals || [],
      productGoal: saved.productGoals || [],
    });
    setIsEditing(false);
  };

  // Safe render helpers
  const renderConcerns = () => {
    const concerns = profile.concerns || [];
    if (concerns.length === 0) return <span className="text-primary-light">—</span>;
    return (
      <div className="flex flex-wrap gap-2">
        {concerns.map((c, i) => (
          <span key={i} className="bg-primary-dull/40 text-primary px-3 py-1 rounded-full text-sm">
            {c}
          </span>
        ))}
      </div>
    );
  };

 const renderGoals = () => {
  const goals = profile.productGoals || profile.productGoal || [];

  if (goals.length === 0) {
    return <span className="text-primary-light">—</span>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {goals.map((g, i) => {
        // ✅ handle both string & object
        const value =
          typeof g === "string"
            ? g
            : g?.name || g?.value || JSON.stringify(g);

        return (
          <span
            key={i}
            className="bg-primary-dull/40 text-primary px-3 py-1 rounded-full text-sm"
          >
            {value}
          </span>
        );
      })}
    </div>
  );
};

  return (
    <div className="relative min-h-screen overflow-y-auto overflow-x-hidden">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Settings background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dull/20 via-white/10 to-primary-light/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-primary">Settings</h1>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-primary text-white px-5 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              ✏️ Edit Profile
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="bg-primary text-white px-5 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                💾 Save
              </button>
              <button
                onClick={handleCancel}
                className="bg-primary-dull text-primary px-5 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {showSuccess && (
          <div className="mb-6 p-4 bg-green-100/80 backdrop-blur-sm text-green-700 rounded-xl shadow-md">
            ✅ Profile updated successfully!
          </div>
        )}

        <div className="bg-white/40 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/30">
          <h2 className="text-2xl font-bold text-primary mb-8 pb-2 border-b border-primary-dull/40">
            Your Profile
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Location */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <span className="text-xl">📍</span> Location
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  placeholder="e.g., Mumbai, Delhi"
                  className="w-full p-4 bg-white/60 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              ) : (
                <div className="p-4 bg-white/40 rounded-xl">
                  <span className="text-primary font-semibold">{profile.location || '—'}</span>
                </div>
              )}
            </div>

            {/* Skin Type */}
            <div className="space-y-2" ref={skinTypeRef}>
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <span className="text-xl">🧴</span> Skin Type
              </label>
              {isEditing ? (
                <div className="relative">
                  <div
                    onClick={() => setShowSkinType(!showSkinType)}
                    className="w-full p-4 bg-white/60 rounded-xl shadow-inner cursor-pointer flex justify-between items-center"
                  >
                    <span className="text-gray-700">
                      {profile.skinType || 'Select skin type'}
                    </span>
                    <span className="text-primary text-xl">{showSkinType ? '▲' : '▼'}</span>
                  </div>
                  {showSkinType && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-primary-dull/40 rounded-xl shadow-xl z-50 max-h-60 overflow-y-auto py-2">
                      {skinTypesList.map(type => (
                        <div
                          key={type.value}
                          onClick={() => handleSkinTypeToggle(type.value)}
                          className="px-5 py-3 hover:bg-primary-dull/20 cursor-pointer transition-colors"
                        >
                          <div className="font-medium text-gray-800">{type.label}</div>
                          <div className="text-xs text-primary-light">{type.desc}</div>
                        </div>
                      ))}
                      {isAddingSkinType ? (
                        <div className="px-5 py-3 flex gap-2">
                          <input
                            type="text"
                            value={customSkinType}
                            onChange={(e) => setCustomSkinType(e.target.value)}
                            placeholder="e.g., Acne-prone"
                            className="flex-1 px-3 py-2 border border-primary-dull rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={addCustomSkinType}
                            className="bg-primary text-white px-3 py-1 rounded-lg text-sm"
                          >
                            Add
                          </button>
                          <button
                            type="button"
                            onClick={() => { setIsAddingSkinType(false); setCustomSkinType(''); }}
                            className="text-gray-500 hover:text-gray-700 text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsAddingSkinType(true)}
                          className="w-full text-left px-5 py-2 text-primary hover:bg-primary-dull/20 transition-colors text-sm flex items-center gap-2 border-t border-primary-dull/20 mt-1"
                        >
                          <span>➕</span> Add custom skin type
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 bg-white/40 rounded-xl">
                  <span className="text-primary font-semibold capitalize">{profile.skinType || '—'}</span>
                </div>
              )}
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <span className="text-xl">🏷️</span> Category
              </label>
              {isEditing ? (
                <select
                  name="category"
                  value={profile.category}
                  onChange={handleCategoryChange}
                  className="w-full p-4 bg-white/60 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                >
                  <option value="">Select category</option>
                  {categoryOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              ) : (
                <div className="p-4 bg-white/40 rounded-xl">
                  <span className="text-primary font-semibold capitalize">{profile.category || '—'}</span>
                </div>
              )}
            </div>

            {/* Budget */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <span className="text-xl">💰</span> Budget (₹)
              </label>
              {isEditing ? (
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    pattern="\d*"
                    name="budget"
                    value={profile.budget}
                    onChange={handleBudgetChange}
                    placeholder="Enter amount"
                    className="w-full p-4 pr-20 bg-white/60 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                    <button
                      type="button"
                      onClick={decrementBudget}
                      className="w-8 h-8 bg-primary-dull/40 rounded-lg shadow-sm hover:shadow-md text-primary font-bold text-lg transition-all"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={incrementBudget}
                      className="w-8 h-8 bg-primary-dull/40 rounded-lg shadow-sm hover:shadow-md text-primary font-bold text-lg transition-all"
                    >
                      ↑
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-white/40 rounded-xl">
                  <span className="text-primary font-semibold">₹{profile.budget || '—'}</span>
                </div>
              )}
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <span className="text-xl">👤</span> Gender
              </label>
              {isEditing ? (
                <div className="p-4 bg-white/60 rounded-xl shadow-inner">
                  <div className="flex flex-wrap gap-6">
                    {['female', 'male'].map(g => (
                      <label key={g} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="gender"
                          value={g}
                          checked={profile.gender === g}
                          onChange={handleChange}
                          className="w-5 h-5 accent-primary"
                        />
                        <span className="text-gray-700 capitalize">{g}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-white/40 rounded-xl">
                  <span className="text-primary font-semibold capitalize">{profile.gender || '—'}</span>
                </div>
              )}
            </div>

            {/* Concerns */}
            <div className="space-y-2 md:col-span-2" ref={concernsRef}>
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <span className="text-xl">🎯</span> Skin Concerns
              </label>
              {isEditing ? (
                <div className="relative">
                  <div
                    onClick={() => setShowConcerns(!showConcerns)}
                    className="w-full p-4 bg-white/60 rounded-xl shadow-inner cursor-pointer flex justify-between items-center"
                  >
                    <span className="text-gray-700">
                      {profile.concerns?.length || 0} selected
                    </span>
                    <span className="text-primary text-xl">{showConcerns ? '▲' : '▼'}</span>
                  </div>
                  {showConcerns && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-primary-dull/40 rounded-xl shadow-xl z-50 max-h-64 overflow-y-auto py-2">
                      {concernsList.map(concern => (
                        <label
                          key={concern.value}
                          className="flex items-center px-5 py-3 hover:bg-primary-dull/20 cursor-pointer transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={(profile.concerns || []).includes(concern.value)}
                            onChange={() => handleConcernToggle(concern.value)}
                            className="mr-4 w-5 h-5 accent-primary rounded"
                          />
                          <div>
                            <div className="font-medium text-gray-800">{concern.label}</div>
                            <div className="text-xs text-primary-light">{concern.desc}</div>
                          </div>
                        </label>
                      ))}
                      {(profile.concerns || []).filter(c => !concernsList.some(item => item.value === c)).map(custom => (
                        <div key={custom} className="flex items-center justify-between px-5 py-3 bg-primary-dull/10">
                          <span className="font-medium text-gray-800">{custom}</span>
                          <button
                            type="button"
                            onClick={() => handleConcernToggle(custom)}
                            className="text-red-400 hover:text-red-600"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      {isAddingCustomConcern ? (
                        <div className="px-5 py-3 flex gap-2">
                          <input
                            type="text"
                            value={customConcern}
                            onChange={(e) => setCustomConcern(e.target.value)}
                            placeholder="e.g., Rosacea"
                            className="flex-1 px-3 py-2 border border-primary-dull rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={addCustomConcern}
                            className="bg-primary text-white px-3 py-1 rounded-lg text-sm"
                          >
                            Add
                          </button>
                          <button
                            type="button"
                            onClick={() => { setIsAddingCustomConcern(false); setCustomConcern(''); }}
                            className="text-gray-500 hover:text-gray-700 text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsAddingCustomConcern(true)}
                          className="w-full text-left px-5 py-2 text-primary hover:bg-primary-dull/20 transition-colors text-sm flex items-center gap-2 border-t border-primary-dull/20 mt-1"
                        >
                          <span>➕</span> Add custom concern
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 bg-white/40 rounded-xl">
                  {renderConcerns()}
                </div>
              )}
            </div>

            {/* Goals */}
            <div className="space-y-2 md:col-span-2" ref={goalsRef}>
              <label className="flex items-center gap-2 text-gray-700 font-medium">
                <span className="text-xl">🏆</span> Skincare Goals
              </label>
              {isEditing ? (
                <div className="relative">
                  <div
                    onClick={() => setShowGoals(!showGoals)}
                    className="w-full p-4 bg-white/60 rounded-xl shadow-inner cursor-pointer flex justify-between items-center"
                  >
                    <span className="text-gray-700">
                      {getGoalsArray().length} selected
                    </span>
                    <span className="text-primary text-xl">{showGoals ? '▲' : '▼'}</span>
                  </div>
                  {showGoals && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-primary-dull/40 rounded-xl shadow-xl z-50 max-h-64 overflow-y-auto py-2">
                      {goalsList.map(goal => (
                        <label
                          key={goal.value}
                          className="flex items-center px-5 py-3 hover:bg-primary-dull/20 cursor-pointer transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={getGoalsArray().includes(goal.value)}
                            onChange={() => handleGoalToggle(goal.value)}
                            className="mr-4 w-5 h-5 accent-primary rounded"
                          />
                          <div>
                            <div className="font-medium text-gray-800">{goal.label}</div>
                            <div className="text-xs text-primary-light">{goal.desc}</div>
                          </div>
                        </label>
                      ))}
                      {getGoalsArray().filter(g => !goalsList.some(item => item.value === g)).map(custom => (
                        <div key={custom} className="flex items-center justify-between px-5 py-3 bg-primary-dull/10">
                          <span className="font-medium text-gray-800">{custom}</span>
                          <button
                            type="button"
                            onClick={() => handleGoalToggle(custom)}
                            className="text-red-400 hover:text-red-600"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      {isAddingCustomGoal ? (
                        <div className="px-5 py-3 flex gap-2">
                          <input
                            type="text"
                            value={customGoal}
                            onChange={(e) => setCustomGoal(e.target.value)}
                            placeholder="e.g., Reduce redness"
                            className="flex-1 px-3 py-2 border border-primary-dull rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={addCustomGoal}
                            className="bg-primary text-white px-3 py-1 rounded-lg text-sm"
                          >
                            Add
                          </button>
                          <button
                            type="button"
                            onClick={() => { setIsAddingCustomGoal(false); setCustomGoal(''); }}
                            className="text-gray-500 hover:text-gray-700 text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsAddingCustomGoal(true)}
                          className="w-full text-left px-5 py-2 text-primary hover:bg-primary-dull/20 transition-colors text-sm flex items-center gap-2 border-t border-primary-dull/20 mt-1"
                        >
                          <span>➕</span> Add custom goal
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 bg-white/40 rounded-xl">
                  {renderGoals()}
                </div>
              )}
            </div>
          </div>

          {!isEditing && (
            <p className="text-sm text-primary-light mt-6 text-center">
              Click "Edit Profile" to update your information.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;