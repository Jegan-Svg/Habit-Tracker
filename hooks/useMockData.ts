import { useUser } from '@/context/UserContext';
import * as mog_data from '@/constants/mog_data';
import * as mog_data2 from '@/constants/mog_data2';

export const useMockData = () => {
    const { email } = useUser();

    // Determine which dataset to use based on the email
    const isEmail2 = email?.toLowerCase().includes('email2');

    if (isEmail2) {
        return {
            userLevel: mog_data2.MOCK_USER_LEVEL_2,
            season: mog_data2.MOCK_SEASON_2,
            achievements: mog_data2.MOCK_ACHIEVEMENTS_2,
            habits: mog_data2.MOCK_HABITS_2,
            completionData: mog_data2.MOCK_COMPLETION_DATA_2,
            userProfile: mog_data2.MOCK_USER_PROFILE_2,
        };
    }

    // Default to initial mock data (e.g. for email1)
    return {
        userLevel: mog_data.MOCK_USER_LEVEL,
        season: mog_data.MOCK_SEASON,
        achievements: mog_data.MOCK_ACHIEVEMENTS,
        habits: mog_data.MOCK_HABITS,
        completionData: mog_data.MOCK_COMPLETION_DATA,
        userProfile: mog_data.MOCK_USER_PROFILE,
    };
};
