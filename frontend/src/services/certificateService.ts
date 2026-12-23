import api from "./api";

export interface Certificate {
  id: string;
  courseId: string;
  recipientName: string;
  courseTitle: string;
  lessonCount: number;
  issuedAt: string;
}

export const certificateService = {
  async issue(courseId: string, recipientName: string): Promise<Certificate> {
    const response = await api.post("/certificates", { courseId, recipientName });
    return response.data;
  },

  async mine(): Promise<Certificate[]> {
    const response = await api.get("/certificates/mine");
    return response.data;
  },

  async byId(id: string): Promise<Certificate> {
    const response = await api.get(`/certificates/${encodeURIComponent(id)}`);
    return response.data;
  },
};
