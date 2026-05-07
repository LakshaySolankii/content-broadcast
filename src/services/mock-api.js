import { CONTENT_STATUS, ROLES } from "@/utils/constants";

// Mock users
const mockUsers = [
  {
    id: "teacher-1",
    email: "teacher@school.com",
    password: "password123",
    name: "John Smith",
    role: ROLES.TEACHER,
  },
  {
    id: "teacher-2",
    email: "teacher2@school.com",
    password: "password123",
    name: "Jane Doe",
    role: ROLES.TEACHER,
  },
  {
    id: "principal-1",
    email: "principal@school.com",
    password: "password123",
    name: "Dr. Robert Wilson",
    role: ROLES.PRINCIPAL,
  },
];

// Mock content database
let mockContent = [
  {
    id: "content-1",
    title: "Introduction to Algebra",
    subject: "Mathematics",
    description: "Basic algebraic expressions and equations for grade 8",
    fileUrl: "/placeholder-math.png",
    fileName: "algebra-intro.png",
    fileType: "image/png",
    startTime: "2025-01-15T08:00:00",
    endTime: "2025-12-31T17:00:00",
    rotationDuration: 30,
    status: CONTENT_STATUS.APPROVED,
    teacherId: "teacher-1",
    teacherName: "John Smith",
    createdAt: "2025-01-10T10:30:00",
    rejectionReason: null,
  },
  {
    id: "content-2",
    title: "Photosynthesis Process",
    subject: "Biology",
    description: "Visual diagram of photosynthesis for grade 9",
    fileUrl: "/placeholder-science.png",
    fileName: "photosynthesis.jpg",
    fileType: "image/jpeg",
    startTime: "2025-02-01T09:00:00",
    endTime: "2025-12-30T16:00:00",
    rotationDuration: 45,
    status: CONTENT_STATUS.PENDING,
    teacherId: "teacher-1",
    teacherName: "John Smith",
    createdAt: "2025-02-05T14:20:00",
    rejectionReason: null,
  },
  {
    id: "content-3",
    title: "World War II Timeline",
    subject: "History",
    description: "Key events of WWII in chronological order",
    fileUrl: "/placeholder-history.png",
    fileName: "wwii-timeline.png",
    fileType: "image/png",
    startTime: "2025-03-01T08:00:00",
    endTime: "2025-11-30T15:00:00",
    rotationDuration: 60,
    status: CONTENT_STATUS.REJECTED,
    teacherId: "teacher-2",
    teacherName: "Jane Doe",
    createdAt: "2025-03-02T09:15:00",
    rejectionReason: "Image quality is too low. Please upload a higher resolution version.",
  },
  {
    id: "content-4",
    title: "English Grammar Rules",
    subject: "English",
    description: "Parts of speech and sentence structure",
    fileUrl: "/placeholder-english.png",
    fileName: "grammar-rules.gif",
    fileType: "image/gif",
    startTime: "2025-04-01T07:30:00",
    endTime: "2025-12-15T18:00:00",
    rotationDuration: 20,
    status: CONTENT_STATUS.PENDING,
    teacherId: "teacher-2",
    teacherName: "Jane Doe",
    createdAt: "2025-04-03T11:45:00",
    rejectionReason: null,
  },
  {
    id: "content-5",
    title: "Chemical Bonding",
    subject: "Chemistry",
    description: "Types of chemical bonds with examples",
    fileUrl: "/placeholder-chemistry.png",
    fileName: "chemical-bonds.png",
    fileType: "image/png",
    startTime: "2025-05-01T08:00:00",
    endTime: "2025-12-31T16:00:00",
    rotationDuration: 40,
    status: CONTENT_STATUS.APPROVED,
    teacherId: "teacher-1",
    teacherName: "John Smith",
    createdAt: "2025-05-05T16:00:00",
    rejectionReason: null,
  },
];

// Simulate network delay
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Generate unique ID
const generateId = () => `content-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const mockApi = {
  // Auth
  async login(email, password) {
    await delay(800);
    const user = mockUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) {
      throw { response: { status: 401, data: { message: "Invalid email or password" } } };
    }
    const { password: _, ...userWithoutPassword } = user;
    return {
      token: `mock-jwt-token-${user.id}-${Date.now()}`,
      user: userWithoutPassword,
    };
  },

  async getProfile(userId) {
    await delay(300);
    const user = mockUsers.find((u) => u.id === userId);
    if (!user) throw { response: { status: 404, data: { message: "User not found" } } };
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },

  // Content
  async uploadContent(data) {
    await delay(1200);
    const newContent = {
      id: generateId(),
      ...data,
      fileUrl: data.file ? URL.createObjectURL(data.file) : "/placeholder.png",
      fileName: data.file?.name || "uploaded-file.png",
      fileType: data.file?.type || "image/png",
      status: CONTENT_STATUS.PENDING,
      createdAt: new Date().toISOString(),
      rejectionReason: null,
    };
    mockContent = [newContent, ...mockContent];
    return newContent;
  },

  async getMyContent(teacherId, params = {}) {
    await delay(600);
    let content = mockContent.filter((c) => c.teacherId === teacherId);
    if (params.status) {
      content = content.filter((c) => c.status === params.status);
    }
    return { data: content, total: content.length };
  },

  async getAllContent(params = {}) {
    await delay(600);
    let content = [...mockContent];
    if (params.status) {
      content = content.filter((c) => c.status === params.status);
    }
    if (params.search) {
      const search = params.search.toLowerCase();
      content = content.filter(
        (c) =>
          c.title.toLowerCase().includes(search) ||
          c.subject.toLowerCase().includes(search) ||
          c.teacherName.toLowerCase().includes(search)
      );
    }
    return { data: content, total: content.length };
  },

  async getTeacherStats(teacherId) {
    await delay(400);
    const content = mockContent.filter((c) => c.teacherId === teacherId);
    return {
      total: content.length,
      pending: content.filter((c) => c.status === CONTENT_STATUS.PENDING).length,
      approved: content.filter((c) => c.status === CONTENT_STATUS.APPROVED).length,
      rejected: content.filter((c) => c.status === CONTENT_STATUS.REJECTED).length,
    };
  },

  async getPrincipalStats() {
    await delay(400);
    return {
      total: mockContent.length,
      pending: mockContent.filter((c) => c.status === CONTENT_STATUS.PENDING).length,
      approved: mockContent.filter((c) => c.status === CONTENT_STATUS.APPROVED).length,
      rejected: mockContent.filter((c) => c.status === CONTENT_STATUS.REJECTED).length,
    };
  },

  // Approvals
  async getPendingContent() {
    await delay(600);
    const pending = mockContent.filter((c) => c.status === CONTENT_STATUS.PENDING);
    return { data: pending, total: pending.length };
  },

  async approveContent(contentId) {
    await delay(800);
    const index = mockContent.findIndex((c) => c.id === contentId);
    if (index === -1) throw { response: { status: 404, data: { message: "Content not found" } } };
    mockContent[index] = { ...mockContent[index], status: CONTENT_STATUS.APPROVED };
    return mockContent[index];
  },

  async rejectContent(contentId, reason) {
    await delay(800);
    const index = mockContent.findIndex((c) => c.id === contentId);
    if (index === -1) throw { response: { status: 404, data: { message: "Content not found" } } };
    mockContent[index] = {
      ...mockContent[index],
      status: CONTENT_STATUS.REJECTED,
      rejectionReason: reason,
    };
    return mockContent[index];
  },

  // Live content
  async getLiveContent(teacherId) {
    await delay(500);
    const now = new Date().toISOString();
    const live = mockContent.filter(
      (c) =>
        c.teacherId === teacherId &&
        c.status === CONTENT_STATUS.APPROVED &&
        c.startTime <= now &&
        c.endTime >= now
    );
    return { data: live };
  },
};
