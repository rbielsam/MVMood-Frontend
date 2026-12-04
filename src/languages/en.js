const en = {
    login: {
        logInMVMood: "Log in to MVMood",
        email: "email",
        password: "password",
        logIn: "log in",
        signUp: "sign up",
        forgotPassword: "forgot password?"
    },

    signUp: {
        terms: "por hacer",
        acceptTerms: "I accept terms and conditions",
        signUpMVMood: "Sign up to MVMood",
        nickname: "nickname",
        email: "email",
        password: "password",
        repeatPassword: "repeat password",
        signUp: "sign up"
    },

    forgotPassword: {
        writeEmail: "Write your email",
        email: "email",
        resetPassword: "Reset password",
        sending: "Sending..."
    },

    resetPassword: {
        writeNewPassword: "Write your new password",
        newPassword: "New password",
        repeatPassword: "Repeat password",
        submit: "Reset password",
        sending: "Saving...",
        passwordMismatch: "Passwords do not match",
        passwordTooShort: "Password must be at least 8 characters",
        invalidLink: "The link is invalid or has expired",
        requestNewLink: "Request a new link",
        backToLogin: "Back to login"
    },

    errorPage: {
        title: "Error accessing the selected path",
        returnHome: "Return to home"
    },

    Sidebar: {
        home: 'home',
        profile: "profile",
        notifications: 'notifications',
        chat: 'chat',
        messages: "messages",
        admin: 'administration',
        logout: 'logout',
    },

    Admin: {
        title: "Administration panel",
        users: "Users",
        whitelist: "Access list",
        moderation: "Moderation",
        appearance: "Appearance",
        snow_title: "Snow effect",
        snow_description: "Shows animated snowflakes across the app. Decorative only.",
        snow_active: "On",
        snow_inactive: "Off",
        ok_snow: "Appearance updated",
        search: "Search by name or email",
        filter_comunidad: "Community",
        filter_baneado: "Status",
        all: "all",
        active: "Active",
        banned: "Banned",
        filter: "Filter",
        clear: "Clear",
        create_user: "Create user",
        create_user_hint: "The account will be verified and will not need the access list. The password must be at least 8 characters long.",
        nickname: "Nickname",
        email: "Email",
        password: "Password",
        communities: "Communities",
        communities_of: "Communities of",
        ban: "Ban",
        unban: "Unban",
        delete: "Delete",
        confirm: "Confirm",
        cancel: "Cancel",
        save: "Save",
        chats_afectados: "{n} conversations without a shared community will be deleted.",
        no_results: "No results.",
        loading: "Loading...",
        verified: "Verified",
        min_one_community: "Choose at least one community.",
        confirm_ban: "Ban this account? Its session will be closed.",
        confirm_unban: "Unban this account?",
        confirm_delete: "Delete the account of",
        previous: "Previous",
        next: "Next",
        ok_create_user: "User created successfully",
        ok_communities: "Communities updated. Conversations deleted:",
        ok_ban: "User banned",
        ok_unban: "User unbanned",
        ok_delete_user: "User deleted",
        ok_create_email: "Email authorized",
        ok_delete_email: "Email removed from the list",
        ok_delete_post: "Post deleted",
        ok_delete_comment: "Comment deleted",
        used: "Used",
        available: "Available",
        add_email: "Authorize email",
        whitelist_hint: "These emails can sign up even if they do not belong to the institute domain.",
        confirm_delete_email: "Remove this email from the list:",
        community: "Community",
        no_posts: "There are no posts in this community.",
        unknown_author: "Unknown author",
        comments: "comments",
        show_comments: "Show comments",
        hide_comments: "Hide comments",
        no_comments: "No comments yet.",
        account_type: "Account type",
        type_user: "Regular user",
        type_demo: "Demo account",
        demo_hint: "The demo account can read the checked zones. Writing is off by default and it can never use the chat.",
        permissions: "Permissions",
        permissions_of: "Permissions of",
        writing: "Allow writing",
        zones: "Visible zones",
        zona_muro: "Wall",
        zona_comentarios: "Comments",
        zona_chat: "Chat",
        zona_perfil: "Profile",
        zona_notificaciones: "Notifications",
        ok_permissions: "Permissions updated"
    },

    Demo: {
        banner: "Demo account: read only",
        noZones: "The administrator has not enabled any zone for this account.",
        card_title: "Want to try MVMood?",
        card_text: "Sign in with the demo account and explore the demo community.",
        card_button: "Try the demo",
        card_loading: "Entering the demo...",
        card_note: "Fictional content. Read-only by default.",
        card_error: "We couldn't enter the demo. Please try again.",
        card_unavailable: "The demo is not available right now.",
        card_rate_limited: "Too many attempts. Wait a minute and try again."
    },

    HomePage: {
        no_posts: 'No posts yet.',
        no_posts_comunidad: 'No posts in this community yet.',
        create_post: "Create Post",
        cancel: "cancel",
        adminCannotPost: "Administrators cannot create posts."
    },

    Comunidades: {
        title: "Communities",
        instituto: "Institute",
        daw: "Alumni",
        demo: "Demo"
    },

    CreatePostForm: {
        create: 'create post',
        share_your_updates: "share your updates...",
        send: 'send'
    },

    Post: {
        no_comments_yet: "No comments yet",
        likes: "likes",
        comment: "comment",
        edit: 'edit',
        report: "report",
        type_message: 'type message...',
        comments: 'comments',
        save: "save",
        cancel: "cancel",
        delete: 'Delete',
        sure_delete_post: "Are you sure you want to delete this post?",
        sure_delete_comment: "Are you sure you want to delete this comment?"
    },

    NotificationsPage: {
        notifications: 'notifications',
        no_notifications: 'No notifications yet',

    },

    ProfilePage: {
        errorServerConnectionProfile: "Server connection error: ",
        settings: 'settings',
        profile_edit: "profile edit",
        nickname: "nickname",
        save: "Save",
        cancel: "cancel",
        change_password: 'change password',
        terms_conditions: 'terms conditions',
        delete_account: 'delete account',
        about: 'About MVMood',
        about_title: 'About MVMood',
        about_p1: 'MVMood is the social network of the MVM institute. It was created so that students and teachers can share news, solve doubts and stay in contact within the school.',
        about_p2: 'With MVMood you can post on the wall, comment on and like posts, chat privately and customise your profile.',
        about_p3: 'Access is limited to institute email accounts. Your email is not shown to other users, and you can delete your account from Settings whenever you want.',
        about_credits: 'Project developed by the MVMood team.',
        current_password: "current password",
        new_password: "new password",
        repeat_password: "repeat password",
        confirm_password: "confirm password",
        fill_all_fields: "Fill all fields",
        password_mismatch: "Password mismatch",
        password_too_short: "Password too short",
        password_updated: "Password updated",
        errorDeleteUser: "Error when deleting account: ",
        okDeleteUser: "Account successfuly deleted"
    },

    ChatPage: {
        chats: "chats"
    },

    ChatNotifications: {
        unread_messages: "Unread messages"
    },

    Chat: {
        back: "back",
        send: "send",
        demoNoWrite: "The demo account cannot send messages."
    },

    ConversacionesChat: {
        conversations: "Conversations",
        loading_conversations: "loading conversations...",
        no_conversations_yet: "No conversations yet",
        no_messages_yet: "No messages yet"
    },

    ChatUserList: {
        users: "Users",
        no_users: "No users in this community."
    },

    LanguageMenu: {
        english: "English",
        spanish: "Spanish",
        catalan: "Catalan"
    },

    UserFunctions: {
        errorServerConnection: "Error conecting to the server: ",
        errorServerLogin: "Server login error: ",
        okLogin: "Correct login: ",
        errorServerRegister: "Error in registration: ",
        okRegister: "Correct registration",
        errorServerResetPassword: "Error updating password: ",
        okResetPassword: "Password updated correctly",
        errorServerGetDataUserLogged: "Error receiving user data: ",
        okGetDataUserLogged: "User data received corectly",
        errorServerUpdateNickname: "Error receiving updated nickname: ",
        okUpdateNickname: "Nickname updated correctly",
        errorServerUpdatePassword: "Error updating password: ",
        okUpdatePassword: "Contraseña actualizada correctamente",
        errorForgotPassword: "Could not send the link: ",
        okForgotPassword: "If the email is registered, you will receive a link to reset your password.",
        errorConfirmResetPassword: "Could not reset the password: ",
        okConfirmResetPassword: "Password reset successfully. Please log in again."
    },

    errorPosts: {
        errorServerConnectionPosts: "Error conecting to the server: ",
        errorServerLoadPosts: "Error loading POSTS: ",
        okLoadPosts: "POSTS loaded correctly",
        errorServerCreatePost: "Error in creating the POST: ",
        okCreatePost: "POST created successfully",
        errorServerDeletePost: "Error deleting the POST: ",
        okDeletePost: "Post successfully deleted",
        errorServerUpdatePost: "Error in POST editing: ",
        okUpdatePost: "POST edited correctly"
    },

    errorLikes: {
        errorServerConnectionLikes: "Error conecting to the server: ",
        errorLike: "Error processing LIKE: ",
        okLike: "LIKE processed correctly"
    },

    errorComments: {
        errorServerConnectionComments: "Error conecting to the server: ",
        errorLoadingComments: "Error loading comments: ",
        okCreateComment: "Comment created successfully",
        errorCreatingComment: "Error creating comment: ",
        okDeleteComment: "Comment deleted successfully",
        errorDeletingComment: "Error deleting the comment: "
    },

    errorChat: {
        errorServerConnectionChat: "Error conecting to the server: ",
        errorReturnChat: "The returned chat is invalid: ",
        errorFormatoInesperado: "Unexpetec format no correct: ",
        okLiveMessageReceived: "Live message received: ",
        ignoredMessage: "Message ignored, already exist in the list",
        renderedChat: "Rendered chat",
        errorConversacionesChat: "Unexpeted server response: ",
        errorReceivedListUsers: "Error receiving user list: ",
        errorNoComunidad: "You cannot start a conversation with someone from another community."
    }
};

export default en;