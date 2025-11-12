import { axiosInstance } from '@/shared/lib/axiosInstance';
import { TopicList } from '../model';

export class TopicService {
  static async getAllTopics(): Promise<TopicList> {
    const response = await axiosInstance.get('/topics');
    return response.data;
  }
}
