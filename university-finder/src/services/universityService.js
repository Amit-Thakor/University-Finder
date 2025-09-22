import { API_CONFIG } from '../constants';
import { famousUniversities } from '../data/famousUniversities';

class UniversityService {
  async searchUniversities(filters) {
    const { name, country, course, ranking, fees, type, showFamous } = filters;
    
    // If showFamous is true, return famous universities directly
    if (showFamous) {
      return this.applyAdvancedFilters(famousUniversities, { course, ranking, fees, type });
    }
    
    // If no search criteria, return famous universities
    if (!name && !country && !course) {
      return this.applyAdvancedFilters(famousUniversities, { ranking, fees, type });
    }
    
    try {
      // Try API first
      const apiResults = await this.fetchFromAPI({ name, country });
      
      // Enhance with local data
      const enhancedResults = this.enhanceWithLocalData(apiResults);
      
      // Apply advanced filters
      const filteredResults = this.applyAdvancedFilters(enhancedResults, {
        course, ranking, fees, type
      });
      
      return filteredResults;
    } catch (error) {
      console.warn('API failed, using local data:', error);
      return this.searchLocalData(filters);
    }
  }

  async fetchFromAPI({ name, country }) {
    const apiUrls = [API_CONFIG.UNIVERSITIES_API, API_CONFIG.UNIVERSITIES_API_HTTPS];
    
    for (const baseUrl of apiUrls) {
      try {
        const params = new URLSearchParams();
        if (name) params.append('name', name);
        if (country) params.append('country', country);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
        
        const response = await fetch(`${baseUrl}?${params}`, {
          signal: controller.signal,
          headers: { 'Accept': 'application/json' }
        });
        
        clearTimeout(timeoutId);
        
        if (response.ok) {
          const data = await response.json();
          return data.slice(0, API_CONFIG.MAX_RESULTS);
        }
      } catch (error) {
        console.warn(`API call failed for ${baseUrl}:`, error.message);
        continue;
      }
    }
    throw new Error('All API endpoints failed');
  }

  enhanceWithLocalData(apiResults) {
    return apiResults.map(uni => {
      const localMatch = famousUniversities.find(famous => 
        this.isSimilarUniversity(famous.name, uni.name)
      );
      
      return localMatch ? { ...uni, ...localMatch } : {
        ...uni,
        ranking: this.estimateRanking(uni),
        fees: this.estimateFees(uni),
        courses: this.getCommonCourses(),
        type: uni.type || 'Public'
      };
    });
  }

  searchLocalData(filters) {
    let results = [...famousUniversities];
    
    if (filters.name) {
      results = results.filter(uni => 
        uni.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }
    
    if (filters.country) {
      results = results.filter(uni => 
        uni.country.toLowerCase().includes(filters.country.toLowerCase())
      );
    }
    
    return this.applyAdvancedFilters(results, filters);
  }

  applyAdvancedFilters(universities, filters) {
    let filtered = [...universities];
    
    // Course filter
    if (filters.course && filters.course !== '') {
      filtered = filtered.filter(uni => 
        uni.courses?.includes(filters.course) || 
        this.getCommonCourses().includes(filters.course)
      );
    }
    
    // Ranking filter
    if (filters.ranking && filters.ranking !== 'ALL') {
      const rankingRange = this.getRankingRange(filters.ranking);
      filtered = filtered.filter(uni => 
        uni.ranking >= rankingRange.min && uni.ranking <= rankingRange.max
      );
    }
    
    // Type filter
    if (filters.type && filters.type !== 'ALL') {
      filtered = filtered.filter(uni => uni.type === filters.type);
    }
    
    return filtered;
  }

  sortUniversities(universities, sortBy) {
    return [...universities].sort((a, b) => {
      switch (sortBy) {
        case 'ranking':
          return (a.ranking || 999) - (b.ranking || 999);
        case 'name':
          return a.name.localeCompare(b.name);
        case 'country':
          return a.country.localeCompare(b.country);
        case 'established':
          return (b.established || 0) - (a.established || 0);
        case 'fees':
          return (a.fees || 0) - (b.fees || 0);
        default:
          return 0;
      }
    });
  }

  // Helper methods
  isSimilarUniversity(name1, name2) {
    const normalize = str => str.toLowerCase().replace(/[^a-z]/g, '');
    const n1 = normalize(name1);
    const n2 = normalize(name2);
    return n1.includes(n2) || n2.includes(n1);
  }

  estimateRanking(uni) {
    // Simple ranking estimation based on name recognition
    const prestigiousKeywords = ['harvard', 'stanford', 'mit', 'oxford', 'cambridge'];
    const name = uni.name.toLowerCase();
    
    for (let i = 0; i < prestigiousKeywords.length; i++) {
      if (name.includes(prestigiousKeywords[i])) {
        return i + 1;
      }
    }
    return Math.floor(Math.random() * 500) + 100;
  }

  estimateFees(uni) {
    // Estimate fees based on country and type
    const country = uni.country?.toLowerCase() || '';
    if (country.includes('united states')) return Math.floor(Math.random() * 50000) + 20000;
    if (country.includes('united kingdom')) return Math.floor(Math.random() * 40000) + 15000;
    if (country.includes('germany') || country.includes('france')) return Math.floor(Math.random() * 5000);
    return Math.floor(Math.random() * 20000) + 5000;
  }

  getCommonCourses() {
    return ['Computer Science', 'Engineering', 'Business', 'Medicine', 'Law', 'Arts'];
  }

  getRankingRange(ranking) {
    const ranges = {
      'TOP_10': { min: 1, max: 10 },
      'TOP_50': { min: 1, max: 50 },
      'TOP_100': { min: 1, max: 100 },
      'ALL': { min: 1, max: 1000 }
    };
    return ranges[ranking] || ranges.ALL;
  }
}

export default new UniversityService();