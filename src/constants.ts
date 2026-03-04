import { StudentRecord, RecruitmentRecord, GovernanceKPIs } from './types';

export const DEPARTMENTS = [
  'College of Engineering',
  'College of Electrical Engineering & Computer Science',
  'College of Bioresources',
  'College of Humanities & Management',
];

export const REGIONS = ['North', 'Central', 'South', 'East', 'Islands'];

export const generateMockStudents = (count: number): StudentRecord[] => {
  return Array.from({ length: count }, (_, i) => {
    const attendance = Math.floor(Math.random() * 40) + 60;
    const lms = Math.floor(Math.random() * 50) + 50;
    const midterm = Math.floor(Math.random() * 60) + 40;
    
    // Simple mock risk logic
    const riskScore = Math.max(0, Math.min(100, (100 - attendance) * 0.4 + (100 - lms) * 0.3 + (100 - midterm) * 0.3));
    
    return {
      id: `2026${String(i).padStart(4, '0')}`,
      attendance,
      lmsEngagement: lms,
      midtermScore: midterm,
      creditLoad: Math.floor(Math.random() * 10) + 15,
      financialAid: Math.random() > 0.8,
      firstGen: Math.random() > 0.7,
      riskScore,
      riskCategory: riskScore > 70 ? 'High' : riskScore > 40 ? 'Medium' : 'Low',
      dropoutProbability: riskScore / 100,
      department: DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)],
    };
  });
};

export const generateMockRecruitment = (count: number): RecruitmentRecord[] => {
  return Array.from({ length: count }, () => {
    const gpa = Number((Math.random() * 1.5 + 2.5).toFixed(2));
    const firstChoiceLikelihood = Math.floor(Math.random() * 100);
    
    return {
      region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
      gpa,
      incomeLevel: Math.random() > 0.7 ? 'High' : Math.random() > 0.3 ? 'Medium' : 'Low',
      major: DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)],
      channel: ['Social', 'Referral', 'Direct', 'Ads'][Math.floor(Math.random() * 4)] as any,
      firstChoiceLikelihood,
      yieldRate: Math.floor(Math.random() * 40) + 30,
      enrollmentProbability: Math.floor(Math.random() * 100),
      recommendedScholarship: Math.random() > 0.5 ? Math.floor(Math.random() * 50000) : 0,
    };
  });
};

export const MOCK_GOVERNANCE: GovernanceKPIs = {
  totalEnrollment: 5420,
  enrollmentTrend: -2.4,
  retentionRate: 88.5,
  retentionForecast: 91.2,
  budgetEfficiency: 94.8,
  deptPerformance: {
    'Engineering': 92,
    'EECS': 95,
    'Bioresources': 88,
    'Humanities': 85,
  },
  facultyWorkload: {
    'Engineering': 18.5,
    'EECS': 21.2,
    'Bioresources': 16.8,
    'Humanities': 14.5,
  }
};
