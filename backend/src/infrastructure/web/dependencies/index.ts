import { AnnouncementLikeRepository } from "../../database/repositories/AnnouncementLikeRepository";
import { AnnouncementRepository } from "../../database/repositories/AnnouncementRepository";
import { CommentRepository } from "../../database/repositories/CommentRepository";
import { CertificateRepository } from "../../database/repositories/CertificateRepository";
import { CourseRepository } from "../../database/repositories/CourseRepository";
import { EnrollmentRepository } from "../../database/repositories/EnrollmentRepository";
import { FeedbackLikeRepository } from "../../database/repositories/FeedbackLikeRepository";
import { FeedbackRepository } from "../../database/repositories/FeedbackRepository";
import { LessonRepository } from "../../database/repositories/LessonRepository";
import { PostLikeRepository } from "../../database/repositories/PostLikeRepository";
import { PostRepository } from "../../database/repositories/PostRepository";
import { ProfileRepository } from "../../database/repositories/ProfileRepository";
import { ProgressRepository } from "../../database/repositories/ProgressRepository";
import { RecentActivityRepository } from "../../database/repositories/RecentActivityRepository";
import { SubscriptionRepository } from "../../database/repositories/SubscriptionRepository";
import { UserRepository } from "../../database/repositories/UserRepository";
import { VideoRepository } from "../../database/repositories/VideoRepository";

import { ActivityService } from "../../services/ActivityService";
import { EmailService } from "../../services/EmailService";
import { IEmailService } from "../../../domain/services/IEmailService";
import { ResendEmailService } from "../../services/ResendEmailService";
import { PaymentService } from "../../services/PaymentService";
import { PasswordService } from "../../services/PasswordService";
import { TokenService } from "../../services/TokenService";
import { S3StorageService } from "../../services/S3StorageService";
import { BrevoService } from "../../services/BrevoService";

import { GetUserActivitiesUseCase } from "../../../application/use-cases/activity/GetUserActivitiesUseCase";
import { GetGlobalActivitiesUseCase } from "../../../application/use-cases/activity/GetGlobalActivitiesUseCase";
import { GetMyRecentActivitiesUseCase } from "../../../application/use-cases/activity/GetMyRecentActivitiesUseCase";

import { GetUsersUseCase } from "../../../application/use-cases/admin/user-managment/GetUsersUseCase";
import { UpdateUserStatusUseCase } from "../../../application/use-cases/admin/user-managment/UpdateUserStatusUseCase";

import { CreateCourseUseCase } from "../../../application/use-cases/admin/course-managment/CreateCourseUseCase";
import { UpdateCourseUseCase } from "../../../application/use-cases/admin/course-managment/UpdateCourseUseCase";
import { DeleteCourseUseCase } from "../../../application/use-cases/admin/course-managment/DeleteCourseUseCase";
import { CourseCoverUseCase } from "../../../application/use-cases/admin/course-managment/CourseCoverUseCase";

import { CreateLessonUseCase } from "../../../application/use-cases/admin/lesson-managment/CreateLessonUseCase";
import { UpdateLessonUseCase } from "../../../application/use-cases/admin/lesson-managment/UpdateLessonUseCase";
import { DeleteLessonUseCase } from "../../../application/use-cases/admin/lesson-managment/DeleteLessonUseCase";
import { GetLessonForAdminUseCase } from "../../../application/use-cases/admin/lesson-managment/GetLessonForAdminUseCase";

import { GetFlaggedPostsUseCase } from "../../../application/use-cases/admin/post-managment/GetFlaggedPostsUseCase";
import { DeletePostUseCase } from "../../../application/use-cases/admin/post-managment/DeletePostUseCase";
import { UnflagPostUseCase } from "../../../application/use-cases/admin/post-managment/UnflagPostUseCase";

import { GetAnalyticsOverviewUseCase } from "../../../application/use-cases/admin/analytics-managment/GetAnalyticsOverviewUseCase";
import { GetRevenueAnalyticsUseCase } from "../../../application/use-cases/admin/analytics-managment/GetRevenueAnalyticsUseCase";
import { GetEngagementAnalyticsUseCase } from "../../../application/use-cases/admin/analytics-managment/GetEngagementAnalyticsUseCase";

import { CreateAnnouncementUseCase } from "../../../application/use-cases/announcement/CreateAnnouncementUseCase";
import { ToggleAnnouncementLikeUseCase } from "../../../application/use-cases/announcement/ToggleAnnouncementLikeUseCase";
import { GetAnnouncementsUseCase } from "../../../application/use-cases/announcement/GetAnnouncementsUseCase";
import { GetAnnouncementByIdUseCase } from "../../../application/use-cases/announcement/GetAnnouncementByIdUseCase";
import { DeleteAnnouncementUseCase } from "../../../application/use-cases/announcement/DeleteAnnouncementUseCase";
import { UpdateAnnouncementUseCase } from "../../../application/use-cases/announcement/UpdateAnnouncementUseCase";
import { UpdateAnnouncementCommentUseCase } from "../../../application/use-cases/announcement/UpdateAnnouncementCommentUseCase";
import { GetAnnouncementCommentCountUseCase } from "../../../application/use-cases/announcement/GetAnnouncementCommentCountUseCase";
import { DeleteAnnouncementCommentUseCase } from "../../../application/use-cases/announcement/DeleteAnnouncementCommentUseCase";

import { LoginUseCase } from "../../../application/use-cases/auth/LoginUseCase";
import { GoogleLoginUseCase } from "../../../application/use-cases/auth/GoogleLoginUseCase";
import { ENV_CONFIG } from "../../config/env.config";
import { RefreshTokenUseCase } from "../../../application/use-cases/auth/RefreshTokenUseCase";
import { RegisterUserUseCase } from "../../../application/use-cases/auth/RegisterUserUseCase";
import { RegisterWithVerificationUseCase } from "../../../application/use-cases/auth/RegisterWithVerificationUseCase";
import { RequestPasswordResetUseCase } from "../../../application/use-cases/auth/RequestPasswordResetUseCase";
import { ResendVerificationCodeUseCase } from "../../../application/use-cases/auth/ResendVerificationCodeUseCase";
import { ResetPasswordUseCase } from "../../../application/use-cases/auth/ResetPasswordUseCase";
import { VerifyEmailUseCase } from "../../../application/use-cases/auth/VerifyEmailUseCase";

import { CheckAuthUseCase } from "../../../application/use-cases/auth/CheckAuthUseCase";
import { ValidateResetTokenUseCase } from "../../../application/use-cases/auth/ValidateResetTokenUseCase";
import { VerifyEmailWithCodeUseCase } from "../../../application/use-cases/auth/VerifyEmailWithCodeUseCase";

import { GetCommentsByPostUseCase } from "../../../application/use-cases/comment/GetCommentsByPostUseCase";
import { GetCommentWithRepliesUseCase } from "../../../application/use-cases/comment/GetCommentWithRepliesUseCase";
import { GetCommentByIdUseCase } from "../../../application/use-cases/comment/GetCommentByIdUseCase";
import { UpdateCommentUseCase } from "../../../application/use-cases/comment/UpdateCommentUseCase";
import { DeleteCommentUseCase } from "../../../application/use-cases/comment/DeleteCommentUseCase";
import { GetRepliesUseCase } from "../../../application/use-cases/comment/GetRepliesUseCase";
import { GetCommentCountUseCase } from "../../../application/use-cases/comment/GetCommentCountUseCase";

import { CreateCommentUseCase } from "../../../application/use-cases/community/CreateCommentUseCase";
import { CreatePostUseCase } from "../../../application/use-cases/community/CreatePostUseCase";
import { GetCommentsUseCase } from "../../../application/use-cases/community/GetCommentsUseCase";
import { ToggleLikeUseCase } from "../../../application/use-cases/community/ToggleLikeUseCase";
import { UploadMediaUseCase } from "../../../application/use-cases/community/UploadMediaUseCase";
import { DeleteMediaUseCase } from "../../../application/use-cases/community/DeleteMediaUseCase";
import { GetPostsUseCase } from "../../../application/use-cases/community/GetPostsUseCase";
import { DeletePostUseCase as CommunityDeletePostUseCase } from "../../../application/use-cases/community/DeletePostUseCase";
import { EditPostUseCase } from "../../../application/use-cases/community/EditPostUseCase";
import { UpdateCommentUseCase as CommunityUpdateCommentUseCase } from "../../../application/use-cases/community/UpdateCommentUseCase";
import { GetCommentByIdUseCase as CommunityGetCommentByIdUseCase } from "../../../application/use-cases/community/GetCommentByIdUseCase";
import { DeleteCommentUseCase as CommunityDeleteCommentUseCase } from "../../../application/use-cases/community/DeleteCommentUseCase";
import { GetRepliesUseCase as CommunityGetRepliesUseCase } from "../../../application/use-cases/community/GetRepliesUseCase";
import { GetCommentCountUseCase as CommunityGetCommentCountUseCase } from "../../../application/use-cases/community/GetCommentCountUseCase";
import { CreateCommentForAllUseCase } from "../../../application/use-cases/community/CreateCommentForAllUseCase";

import { GetCertificatesUseCase } from "../../../application/use-cases/certificate/GetCertificatesUseCase";
import { IssueCertificateUseCase } from "../../../application/use-cases/certificate/IssueCertificateUseCase";
import { EnrollInCourseUseCase } from "../../../application/use-cases/course/EnrollInCourseUseCase";
import { GetAllCoursesUseCase } from "../../../application/use-cases/course/GetAllCoursesUseCase";
import { GetCourseByIdUseCase } from "../../../application/use-cases/course/GetCourseByIdUseCase";
import { GetCourseLessonsUseCase } from "../../../application/use-cases/course/GetCourseLessonsUseCase";
import { GetMyEnrollmentsUseCase } from "../../../application/use-cases/course/GetMyEnrollmentsUseCase";
import { GetMyCourseProgressUseCase } from "../../../application/use-cases/course/GetMyCourseProgressUseCase";
import { CheckEnrollmentUseCase } from "../../../application/use-cases/course/CheckEnrollmentUseCase";
import { GetLessonByIdUseCase } from "../../../application/use-cases/course/GetLessonByIdUseCase";
import { CompleteLessonUseCase } from "../../../application/use-cases/course/CompleteLessonUseCase";

import { LessonAccessService } from "../../../application/services/LessonAccessService";
import { LessonMediaService } from "../../services/LessonMediaService";
import { MediaController } from "../controllers/media.controller";

import { GetDashboardDataUseCase } from "../../../application/use-cases/dashboard/GetDashboardDataUseCase";

import { CreateFeedbackUseCase } from "../../../application/use-cases/feedback/CreateFeedbackUseCase";
import { GetFeedbackListUseCase } from "../../../application/use-cases/feedback/GetFeedbackListUseCase";
import { ToggleFeedbackLikeUseCase } from "../../../application/use-cases/feedback/ToggleFeedbackLikeUseCase";
import { UploadMediaUseCase as FeedbackUploadMediaUseCase } from "../../../application/use-cases/feedback/UploadMediaUseCase";
import { DeleteMediaUseCase as FeedbackDeleteMediaUseCase } from "../../../application/use-cases/feedback/DeleteMediaUseCase";
import { GetFeedbackByIdUseCase } from "../../../application/use-cases/feedback/GetFeedbackByIdUseCase";
import { UpdateFeedbackUseCase } from "../../../application/use-cases/feedback/UpdateFeedbackUseCase";
import { DeleteFeedbackUseCase } from "../../../application/use-cases/feedback/DeleteFeedbackUseCase";
import { GetCommentsByFeedbackUseCase } from "../../../application/use-cases/feedback/GetCommentsByFeedbackUseCase";
import { CreateCommentOnFeedbackUseCase } from "../../../application/use-cases/feedback/CreateCommentOnFeedbackUseCase";
import { GetCommentCountUseCase as FeedbackGetCommentCountUseCase } from "../../../application/use-cases/feedback/GetCommentCountUseCase";

import { CreatePaymentIntentUseCase } from "../../../application/use-cases/payment/CreatePaymentIntentUseCase";
import { CreateCheckoutSessionUseCase } from "../../../application/use-cases/payment/CreateCheckoutSessionUseCase";
import { VerifyCheckoutSessionUseCase } from "../../../application/use-cases/payment/VerifyCheckoutSessionUseCase";
import { CreateCustomerPortalUseCase } from "../../../application/use-cases/payment/CreateCustomerPortalUseCase";
import { EndTrialUseCase } from "../../../application/use-cases/payment/EndTrialUseCase";
import { HandleWebhookUseCase } from "../../../application/use-cases/payment/HandleWebhookUseCase";

import { GetMyProfileUseCase } from "../../../application/use-cases/profile/GetMyProfileUseCase";
import { UpdateProfileUseCase } from "../../../application/use-cases/profile/UpdateProfileUseCase";
import { UpdateAvatarUseCase } from "../../../application/use-cases/profile/UpdateAvatarUseCase";
import { RemoveAvatarUseCase } from "../../../application/use-cases/profile/RemoveAvatarUseCase";

import { CheckUserSubscriptionUseCase } from "../../../application/use-cases/subscription/CheckUserSubscriptionUseCase";
import { HandleSubscriptionWebhookUseCase } from "../../../application/use-cases/subscription/HandleSubscriptionWebhookUseCase";

import { CheckTourVideoStatusUseCase } from "../../../application/use-cases/video/CheckTourVideoStatusUseCase";
import { CreateOrUpdateVideoUseCase } from "../../../application/use-cases/video/CreateOrUpdateVideoUseCase";
import { DeleteVideoUseCase } from "../../../application/use-cases/video/DeleteVideoUseCase";
import { GetVideoUseCase } from "../../../application/use-cases/video/GetVideosUseCase";
import { MarkTourVideoViewedUseCase } from "../../../application/use-cases/video/MarkTourVideoViewedUseCase";

import { ActivityController } from "../controllers/activity.controller";
import { AdminController } from "../controllers/admin.controller";
import { AnnouncementController } from "../controllers/announcement.controller";
import { AuthController } from "../controllers/auth.controller";
import { CommentController } from "../controllers/comment.controller";
import { CommunityController } from "../controllers/community.controller";
import { CertificateController } from "../controllers/certificate.controller";
import { CourseController } from "../controllers/course.controller";
import { DashboardController } from "../controllers/dashboard.controller";
import { FeedbackController } from "../controllers/feedback.controller";
import { PaymentController } from "../controllers/payment.controller";
import { ProfileController } from "../controllers/profile.controller";
import { SubscriptionController } from "../controllers/subscription.controller";
import { VideoController } from "../controllers/video.controller";

export interface DependencyContainer {
    repositories: {
        announcementLike: AnnouncementLikeRepository;
        announcement: AnnouncementRepository;
        comment: CommentRepository;
        certificate: CertificateRepository;
        course: CourseRepository;
        enrollment: EnrollmentRepository;
        feedbackLike: FeedbackLikeRepository;
        feedback: FeedbackRepository;
        lesson: LessonRepository;
        postLike: PostLikeRepository;
        post: PostRepository;
        profile: ProfileRepository;
        progress: ProgressRepository;
        recentActivity: RecentActivityRepository;
        subscription: SubscriptionRepository;
        user: UserRepository;
        video: VideoRepository;
    };

    services: {
        activity: ActivityService;
        email: IEmailService;
        payment: PaymentService;
        password: PasswordService;
        token: TokenService;
        s3Storage: S3StorageService;
        brevo: BrevoService;
    };

    lessonAccess: LessonAccessService;

    useCases: {

        getUserActivities: GetUserActivitiesUseCase;
        getGlobalActivities: GetGlobalActivitiesUseCase;
        getMyRecentActivities: GetMyRecentActivitiesUseCase;

        getUsers: GetUsersUseCase;
        updateUserStatus: UpdateUserStatusUseCase;

        createCourse: CreateCourseUseCase;
        updateCourse: UpdateCourseUseCase;
        deleteCourse: DeleteCourseUseCase;
        courseCover: CourseCoverUseCase;

        createLesson: CreateLessonUseCase;
        updateLesson: UpdateLessonUseCase;
        deleteLesson: DeleteLessonUseCase;
        getLessonForAdmin: GetLessonForAdminUseCase;

        getFlaggedPosts: GetFlaggedPostsUseCase;
        deletePost: DeletePostUseCase;
        unflagPost: UnflagPostUseCase;

        getAnalyticsOverview: GetAnalyticsOverviewUseCase;
        getRevenueAnalytics: GetRevenueAnalyticsUseCase;
        getEngagementAnalytics: GetEngagementAnalyticsUseCase;


        createAnnouncement: CreateAnnouncementUseCase;
        toggleAnnouncementLike: ToggleAnnouncementLikeUseCase;
        getAnnouncements: GetAnnouncementsUseCase;
        getAnnouncementById: GetAnnouncementByIdUseCase;
        deleteAnnouncement: DeleteAnnouncementUseCase;
        updateAnnouncement: UpdateAnnouncementUseCase;
        updateAnnouncementComment: UpdateAnnouncementCommentUseCase;
        getAnnouncementCommentCount: GetAnnouncementCommentCountUseCase;
        deleteAnnouncementComment: DeleteAnnouncementCommentUseCase;

        login: LoginUseCase;
        googleLogin: GoogleLoginUseCase;
        refreshToken: RefreshTokenUseCase;
        registerUser: RegisterUserUseCase;
        registerWithVerification: RegisterWithVerificationUseCase;
        requestPasswordReset: RequestPasswordResetUseCase;
        resendVerificationCode: ResendVerificationCodeUseCase;
        resetPassword: ResetPasswordUseCase;
        verifyEmail: VerifyEmailUseCase;
        checkAuth: CheckAuthUseCase;
        validateResetToken: ValidateResetTokenUseCase;
        verifyEmailWithCode: VerifyEmailWithCodeUseCase;

        getCommentsByPost: GetCommentsByPostUseCase;
        getCommentWithReplies: GetCommentWithRepliesUseCase;
        getCommentById: GetCommentByIdUseCase;
        updateComment: UpdateCommentUseCase;
        deleteComment: DeleteCommentUseCase;
        getReplies: GetRepliesUseCase;
        getCommentCount: GetCommentCountUseCase;

        createComment: CreateCommentUseCase;
        createPost: CreatePostUseCase;
        getComments: GetCommentsUseCase;
        toggleLike: ToggleLikeUseCase;
        uploadMedia: UploadMediaUseCase;
        deleteMedia: DeleteMediaUseCase;
        getPosts: GetPostsUseCase;
        communityDeletePost: CommunityDeletePostUseCase;
        editPost: EditPostUseCase;
        communityUpdateComment: CommunityUpdateCommentUseCase;
        communityGetCommentById: CommunityGetCommentByIdUseCase;
        communityDeleteComment: CommunityDeleteCommentUseCase;
        communityGetReplies: CommunityGetRepliesUseCase;
        communityGetCommentCount: CommunityGetCommentCountUseCase;
        createCommentForAll: CreateCommentForAllUseCase;

        issueCertificate: IssueCertificateUseCase;
        getCertificates: GetCertificatesUseCase;
        enrollInCourse: EnrollInCourseUseCase;
        getAllCourses: GetAllCoursesUseCase;
        getCourseById: GetCourseByIdUseCase;
        getCourseLessons: GetCourseLessonsUseCase;
        getMyEnrollments: GetMyEnrollmentsUseCase;
        getMyCourseProgress: GetMyCourseProgressUseCase;
        checkEnrollment: CheckEnrollmentUseCase;
        getLessonById: GetLessonByIdUseCase;

        getDashboardData: GetDashboardDataUseCase;

        createFeedback: CreateFeedbackUseCase;
        getFeedbackList: GetFeedbackListUseCase;
        toggleFeedbackLike: ToggleFeedbackLikeUseCase;
        feedbackUploadMedia: FeedbackUploadMediaUseCase;
        feedbackDeleteMedia: FeedbackDeleteMediaUseCase;
        getFeedbackById: GetFeedbackByIdUseCase;
        updateFeedback: UpdateFeedbackUseCase;
        deleteFeedback: DeleteFeedbackUseCase;
        getCommentsByFeedback: GetCommentsByFeedbackUseCase;
        createCommentOnFeedback: CreateCommentOnFeedbackUseCase;
        feedbackGetCommentCount: FeedbackGetCommentCountUseCase;

        completeLesson: CompleteLessonUseCase;

        createPaymentIntent: CreatePaymentIntentUseCase;
        createCheckoutSession: CreateCheckoutSessionUseCase;
        verifyCheckoutSession: VerifyCheckoutSessionUseCase;
        createCustomerPortal: CreateCustomerPortalUseCase;
        endTrial: EndTrialUseCase;
        handleWebhook: HandleWebhookUseCase;

        getMyProfile: GetMyProfileUseCase;
        updateProfile: UpdateProfileUseCase;
        updateAvatar: UpdateAvatarUseCase;
        removeAvatar: RemoveAvatarUseCase;

        checkUserSubscription: CheckUserSubscriptionUseCase;
        handleSubscriptionWebhook: HandleSubscriptionWebhookUseCase;

        checkTourVideoStatus: CheckTourVideoStatusUseCase;
        createOrUpdateVideo: CreateOrUpdateVideoUseCase;
        deleteVideo: DeleteVideoUseCase;
        getVideo: GetVideoUseCase;
        markTourVideoViewed: MarkTourVideoViewedUseCase;
    };

    controllers: {
        activity: ActivityController;
        admin: AdminController;
        announcement: AnnouncementController;
        auth: AuthController;
        comment: CommentController;
        community: CommunityController;
        certificate: CertificateController;
        course: CourseController;
        dashboard: DashboardController;
        feedback: FeedbackController;
        payment: PaymentController;
        profile: ProfileController;
        subscription: SubscriptionController;
        video: VideoController;
        media: MediaController;
    };
}

let dependencyContainer: DependencyContainer | null = null;

export const setupDependencies = (): DependencyContainer => {
    if (dependencyContainer) {
        return dependencyContainer;
    }

    const repositories = {
        announcementLike: new AnnouncementLikeRepository(),
        announcement: new AnnouncementRepository(),
        comment: new CommentRepository(),
        certificate: new CertificateRepository(),
        course: new CourseRepository(),
        enrollment: new EnrollmentRepository(),
        feedbackLike: new FeedbackLikeRepository(),
        feedback: new FeedbackRepository(),
        lesson: new LessonRepository(),
        postLike: new PostLikeRepository(),
        post: new PostRepository(),
        profile: new ProfileRepository(),
        progress: new ProgressRepository(),
        recentActivity: new RecentActivityRepository(),
        subscription: new SubscriptionRepository(),
        user: new UserRepository(),
        video: new VideoRepository(),
    };

    const services = {
        activity: new ActivityService(),
        email: ENV_CONFIG.EMAIL_HOST ? new EmailService() : new ResendEmailService(),
        payment: new PaymentService(),
        password: new PasswordService(),
        token: new TokenService(),
        s3Storage: new S3StorageService(),
        brevo: new BrevoService(),
    };

    const checkUserSubscription = new CheckUserSubscriptionUseCase(
        repositories.subscription,
        repositories.user
    );
    const lessonAccess = new LessonAccessService(checkUserSubscription);
    const lessonMedia = new LessonMediaService();

    const useCases = {

        getUserActivities: new GetUserActivitiesUseCase(
            repositories.recentActivity
        ),
        getGlobalActivities: new GetGlobalActivitiesUseCase(
            repositories.recentActivity,
            repositories.user,
            repositories.profile
        ),
        getMyRecentActivities: new GetMyRecentActivitiesUseCase(
            repositories.recentActivity
        ),

        getUsers: new GetUsersUseCase(
            repositories.user,
            repositories.profile,
            repositories.subscription
        ),
        updateUserStatus: new UpdateUserStatusUseCase(
            repositories.user
        ),

        createCourse: new CreateCourseUseCase(
            repositories.course
        ),
        updateCourse: new UpdateCourseUseCase(
            repositories.course
        ),
        deleteCourse: new DeleteCourseUseCase(
            repositories.course
        ),
        courseCover: new CourseCoverUseCase(
            repositories.course,
            services.s3Storage
        ),

        createLesson: new CreateLessonUseCase(
            repositories.lesson
        ),
        updateLesson: new UpdateLessonUseCase(
            repositories.lesson
        ),
        deleteLesson: new DeleteLessonUseCase(
            repositories.lesson
        ),
        getLessonForAdmin: new GetLessonForAdminUseCase(
            repositories.lesson
        ),

        getFlaggedPosts: new GetFlaggedPostsUseCase(
            repositories.post
        ),
        deletePost: new DeletePostUseCase(
            repositories.post
        ),
        unflagPost: new UnflagPostUseCase(),

        getAnalyticsOverview: new GetAnalyticsOverviewUseCase(
            repositories.user,
            repositories.profile,
            repositories.progress,
            repositories.course,
            repositories.lesson
        ),
        getRevenueAnalytics: new GetRevenueAnalyticsUseCase(),
        getEngagementAnalytics: new GetEngagementAnalyticsUseCase(
            repositories.progress,
            repositories.post,
            repositories.user
        ),

        createAnnouncement: new CreateAnnouncementUseCase(
            repositories.announcement,
            repositories.user,
            repositories.profile,
            services.activity
        ),
        toggleAnnouncementLike: new ToggleAnnouncementLikeUseCase(
            repositories.announcement,
            repositories.announcementLike
        ),
        getAnnouncements: new GetAnnouncementsUseCase(
            repositories.announcement
        ),
        getAnnouncementById: new GetAnnouncementByIdUseCase(
            repositories.announcement
        ),
        deleteAnnouncement: new DeleteAnnouncementUseCase(
            repositories.announcement
        ),
        updateAnnouncement: new UpdateAnnouncementUseCase(
            repositories.announcement
        ),
        updateAnnouncementComment: new UpdateAnnouncementCommentUseCase(
            repositories.comment,
            repositories.user,
            repositories.profile
        ),
        getAnnouncementCommentCount: new GetAnnouncementCommentCountUseCase(
            repositories.comment
        ),
        deleteAnnouncementComment: new DeleteAnnouncementCommentUseCase(
            repositories.comment,
            repositories.announcement
        ),

        login: new LoginUseCase(
            repositories.user,
            services.password,
            services.token,
            repositories.profile
        ),
        googleLogin: new GoogleLoginUseCase(
            ENV_CONFIG.GOOGLE_CLIENT_ID,
            repositories.user,
            repositories.profile,
            services.password,
            services.token,
            services.brevo
        ),
        refreshToken: new RefreshTokenUseCase(
            repositories.user,
            services.token
        ),
        registerUser: new RegisterUserUseCase(
            repositories.user,
            repositories.profile,
            services.email,
            services.password,
        ),
        registerWithVerification: new RegisterWithVerificationUseCase(
            repositories.user,
            services.password,
            services.email,
            repositories.profile,
            services.brevo
        ),
        requestPasswordReset: new RequestPasswordResetUseCase(
            repositories.user,
            services.email,
            services.token
        ),
        resendVerificationCode: new ResendVerificationCodeUseCase(
            repositories.user,
            services.email
        ),
        resetPassword: new ResetPasswordUseCase(
            repositories.user,
            services.password,
            services.token
        ),
        verifyEmail: new VerifyEmailUseCase(
            repositories.user,
            services.token
        ),

        checkAuth: new CheckAuthUseCase(
            services.token,
            repositories.profile
        ),
        validateResetToken: new ValidateResetTokenUseCase(
            services.token,
            repositories.user
        ),
        verifyEmailWithCode: new VerifyEmailWithCodeUseCase(
            repositories.user,
            services.token
        ),

        getCommentsByPost: new GetCommentsByPostUseCase(
            new GetCommentsUseCase(
                repositories.comment,
                repositories.user,
                repositories.profile
            ),
            repositories.comment
        ),
        getCommentWithReplies: new GetCommentWithRepliesUseCase(
            repositories.comment,
            repositories.user,
            repositories.profile
        ),
        getCommentById: new GetCommentByIdUseCase(
            repositories.comment,
            repositories.user,
            repositories.profile
        ),
        updateComment: new UpdateCommentUseCase(
            repositories.comment,
            repositories.user,
            repositories.profile
        ),
        deleteComment: new DeleteCommentUseCase(
            repositories.comment
        ),
        getReplies: new GetRepliesUseCase(
            repositories.comment,
            repositories.user,
            repositories.profile
        ),
        getCommentCount: new GetCommentCountUseCase(
            repositories.comment
        ),

        createComment: new CreateCommentUseCase(
            repositories.comment,
            repositories.post,
            repositories.user,
            repositories.profile,
            repositories.subscription
        ),
        createPost: new CreatePostUseCase(
            repositories.post,
            repositories.user,
            repositories.profile,
            repositories.subscription,
            services.activity
        ),
        getComments: new GetCommentsUseCase(
            repositories.comment,
            repositories.user,
            repositories.profile
        ),
        toggleLike: new ToggleLikeUseCase(
            repositories.post,
            repositories.postLike
        ),
        uploadMedia: new UploadMediaUseCase(
            services.s3Storage
        ),
        deleteMedia: new DeleteMediaUseCase(
            services.s3Storage
        ),
        getPosts: new GetPostsUseCase(
            repositories.post
        ),
        communityDeletePost: new CommunityDeletePostUseCase(
            repositories.post,
            repositories.user,
            services.s3Storage
        ),
        editPost: new EditPostUseCase(
            repositories.post,
            services.s3Storage
        ),
        communityUpdateComment: new CommunityUpdateCommentUseCase(
            repositories.comment,
            repositories.user,
            repositories.profile
        ),
        communityGetCommentById: new CommunityGetCommentByIdUseCase(
            repositories.comment,
            repositories.user,
            repositories.profile
        ),
        communityDeleteComment: new CommunityDeleteCommentUseCase(
            repositories.comment
        ),
        communityGetReplies: new CommunityGetRepliesUseCase(
            repositories.comment,
            repositories.user,
            repositories.profile
        ),
        communityGetCommentCount: new CommunityGetCommentCountUseCase(
            repositories.comment
        ),

        createCommentForAll: new CreateCommentForAllUseCase(
            repositories.post,
            repositories.user,
            repositories.profile,
            repositories.comment,
        ),

        issueCertificate: new IssueCertificateUseCase(
            repositories.certificate,
            repositories.course,
            repositories.lesson,
            repositories.progress
        ),
        getCertificates: new GetCertificatesUseCase(
            repositories.certificate
        ),
        enrollInCourse: new EnrollInCourseUseCase(
            repositories.course,
            repositories.enrollment,
            repositories.user
        ),
        getAllCourses: new GetAllCoursesUseCase(
            repositories.course
        ),
        getCourseById: new GetCourseByIdUseCase(
            repositories.course
        ),
        getCourseLessons: new GetCourseLessonsUseCase(
            repositories.lesson,
            repositories.progress,
            repositories.course,
            lessonAccess
        ),
        getMyEnrollments: new GetMyEnrollmentsUseCase(
            repositories.enrollment,
            repositories.course
        ),
        getMyCourseProgress: new GetMyCourseProgressUseCase(
            repositories.course
        ),
        checkEnrollment: new CheckEnrollmentUseCase(
            repositories.enrollment
        ),
        getLessonById: new GetLessonByIdUseCase(
            repositories.lesson,
            repositories.progress,
            repositories.course,
            lessonAccess
        ),

        getDashboardData: new GetDashboardDataUseCase(
            repositories.user,
            repositories.profile,
            repositories.progress,
            repositories.course,
            repositories.lesson,
            repositories.post,
            repositories.recentActivity
        ),

        createFeedback: new CreateFeedbackUseCase(
            repositories.feedback,
            repositories.user,
            repositories.profile
        ),
        getFeedbackList: new GetFeedbackListUseCase(
            repositories.feedback
        ),
        toggleFeedbackLike: new ToggleFeedbackLikeUseCase(
            repositories.feedback,
            repositories.feedbackLike
        ),
        feedbackUploadMedia: new FeedbackUploadMediaUseCase(
            services.s3Storage
        ),
        feedbackDeleteMedia: new FeedbackDeleteMediaUseCase(
            services.s3Storage
        ),
        getFeedbackById: new GetFeedbackByIdUseCase(
            repositories.feedback
        ),
        updateFeedback: new UpdateFeedbackUseCase(
            repositories.feedback,
            services.s3Storage
        ),
        deleteFeedback: new DeleteFeedbackUseCase(
            repositories.feedback,
            services.s3Storage
        ),
        getCommentsByFeedback: new GetCommentsByFeedbackUseCase(
            new GetCommentsUseCase(
                repositories.comment,
                repositories.user,
                repositories.profile
            ),
            repositories.comment
        ),
        createCommentOnFeedback: new CreateCommentOnFeedbackUseCase(
            new CreateCommentUseCase(
                repositories.comment,
                repositories.feedback,
                repositories.user,
                repositories.profile,
                repositories.subscription
            )
        ),
        feedbackGetCommentCount: new FeedbackGetCommentCountUseCase(
            repositories.comment
        ),

        completeLesson: new CompleteLessonUseCase(
            repositories.lesson,
            repositories.progress,
            repositories.course,
            lessonAccess,
            services.activity
        ),

        createPaymentIntent: new CreatePaymentIntentUseCase(
            services.payment
        ),
        createCheckoutSession: new CreateCheckoutSessionUseCase(
            services.payment,
            repositories.subscription
        ),
        verifyCheckoutSession: new VerifyCheckoutSessionUseCase(
            services.payment,
            repositories.user
        ),
        createCustomerPortal: new CreateCustomerPortalUseCase(
            services.payment,
            repositories.subscription
        ),
        endTrial: new EndTrialUseCase(
            services.payment,
            repositories.subscription
        ),
        handleWebhook: new HandleWebhookUseCase(
            services.payment,
            repositories.subscription,
            repositories.user
        ),

        getMyProfile: new GetMyProfileUseCase(
            repositories.profile
        ),
        updateProfile: new UpdateProfileUseCase(
            repositories.profile
        ),
        updateAvatar: new UpdateAvatarUseCase(
            repositories.profile,
            services.s3Storage
        ),
        removeAvatar: new RemoveAvatarUseCase(
            repositories.profile,
            services.s3Storage
        ),

        checkUserSubscription,
        handleSubscriptionWebhook: new HandleSubscriptionWebhookUseCase(
            repositories.subscription,
            repositories.user,
            services.payment
        ),

        checkTourVideoStatus: new CheckTourVideoStatusUseCase(
            repositories.user
        ),
        createOrUpdateVideo: new CreateOrUpdateVideoUseCase(
            repositories.video,
            repositories.user
        ),
        deleteVideo: new DeleteVideoUseCase(
            repositories.video,
            repositories.user
        ),
        getVideo: new GetVideoUseCase(
            repositories.video
        ),
        markTourVideoViewed: new MarkTourVideoViewedUseCase(
            repositories.user
        )
    };

    const controllers = {
        activity: new ActivityController(
            useCases.getUserActivities,
            useCases.getGlobalActivities,
            useCases.getMyRecentActivities
        ),
        admin: new AdminController(
            useCases.getUsers,
            useCases.updateUserStatus,
            useCases.createCourse,
            useCases.updateCourse,
            useCases.deleteCourse,
            useCases.courseCover,
            useCases.createLesson,
            useCases.updateLesson,
            useCases.deleteLesson,
            useCases.getLessonForAdmin,
            useCases.getFlaggedPosts,
            useCases.deletePost,
            useCases.unflagPost,
            useCases.getAnalyticsOverview,
            useCases.getRevenueAnalytics,
            useCases.getEngagementAnalytics,
            useCases.createPost
        ),
        announcement: new AnnouncementController(
            useCases.createAnnouncement,
            useCases.toggleAnnouncementLike,
            useCases.getAnnouncements,
            useCases.getAnnouncementById,
            useCases.deleteAnnouncement,
            useCases.updateAnnouncement,
            useCases.createComment,
            useCases.getComments,
            useCases.updateAnnouncementComment,
            useCases.getAnnouncementCommentCount,
            useCases.deleteAnnouncementComment
        ),
        auth: new AuthController(
            useCases.registerUser,
            useCases.login,
            useCases.refreshToken,
            useCases.requestPasswordReset,
            useCases.resetPassword,
            useCases.validateResetToken,
            useCases.registerWithVerification,
            useCases.verifyEmailWithCode,
            useCases.resendVerificationCode,
            useCases.checkAuth,
            useCases.googleLogin
        ),

        comment: new CommentController(
            useCases.getCommentsByPost,
            useCases.getCommentWithReplies,
            useCases.createComment,
            useCases.getCommentById,
            useCases.updateComment,
            useCases.deleteComment,
            useCases.getReplies,
            useCases.getCommentCount
        ),

        community: new CommunityController(
            useCases.uploadMedia,
            useCases.deleteMedia,
            useCases.createPost,
            useCases.getPosts,
            useCases.toggleLike,
            useCases.communityDeletePost,
            useCases.editPost,
            useCases.getComments,
            useCases.createCommentForAll,
            useCases.communityUpdateComment,
            useCases.communityGetCommentById,
            useCases.communityDeleteComment,
            useCases.communityGetReplies,
            useCases.communityGetCommentCount
        ),

        certificate: new CertificateController(
            useCases.issueCertificate,
            useCases.getCertificates
        ),

        course: new CourseController(
            useCases.getAllCourses,
            useCases.getCourseById,
            useCases.getCourseLessons,
            useCases.completeLesson,
            useCases.enrollInCourse,
            useCases.getMyEnrollments,
            useCases.checkEnrollment,
            useCases.getLessonById,
            useCases.getMyCourseProgress
        ),

        dashboard: new DashboardController(
            useCases.getDashboardData
        ),

        feedback: new FeedbackController(
            useCases.feedbackUploadMedia,
            useCases.feedbackDeleteMedia,
            useCases.createFeedback,
            useCases.getFeedbackList,
            useCases.getFeedbackById,
            useCases.toggleFeedbackLike,
            useCases.updateFeedback,
            useCases.deleteFeedback,
            useCases.getCommentsByFeedback,
            useCases.createCommentOnFeedback,
            useCases.feedbackGetCommentCount
        ),
        payment: new PaymentController(
            useCases.createPaymentIntent,
            useCases.createCheckoutSession,
            useCases.verifyCheckoutSession,
            useCases.createCustomerPortal,
            useCases.endTrial,
            useCases.handleWebhook
        ),
        profile: new ProfileController(
            useCases.getMyProfile,
            useCases.updateProfile,
            useCases.updateAvatar,
            useCases.removeAvatar
        ),

        subscription: new SubscriptionController(
            useCases.checkUserSubscription
        ),
        video: new VideoController(
            useCases.createOrUpdateVideo,
            useCases.getVideo,
            useCases.deleteVideo,
            useCases.checkTourVideoStatus,
            useCases.markTourVideoViewed,
        ),
        media: new MediaController(
            repositories.lesson,
            repositories.course,
            lessonAccess,
            lessonMedia,
        ),
    };

    dependencyContainer = {
        repositories,
        services,
        lessonAccess,
        useCases,
        controllers,
    };

    return dependencyContainer;
};

export const getDependencies = (): DependencyContainer => {
    if (!dependencyContainer) {
        throw new Error('Dependencies not initialized. Call setupDependencies() first.');
    }
    return dependencyContainer;
};

export const getRepositories = () => getDependencies().repositories;
export const getServices = () => getDependencies().services;
export const getUseCases = () => getDependencies().useCases;
export const getControllers = () => getDependencies().controllers;