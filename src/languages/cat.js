const cat = {
    login: {
        logInMVMood: "Incia sessió a MVMood",
        email: "email",
        password: "contrasenya",
        logIn: "Iniciar sessió",
        signUp: "Registra't",
        forgotPassword: "Has oblidat la contrasenya?"
    },

    signUp: {
        terms: "por hacer",
        acceptTerms: "Accepto els termes i condicions",
        signUpMVMood: "Registra't a MVMood",
        nickname: "Nom d'usuari",
        email: "Email",
        password: "Contrasenya",
        repeatPassword: "Repeteix la contrasenya",
        signUp: "Registra't"
    },

    forgotPassword: {
        writeEmail: "Escriu el teu email",
        email: "email",
        resetPassword: "Restableix la contrasenya",
        sending: "Enviant..."
    },

    resetPassword: {
        writeNewPassword: "Escriu la teva nova contrasenya",
        newPassword: "Nova contrasenya",
        repeatPassword: "Repeteix la contrasenya",
        submit: "Restableix la contrasenya",
        sending: "Guardant...",
        passwordMismatch: "Les contrasenyes no coincideixen",
        passwordTooShort: "La contrasenya ha de tenir almenys 8 caràcters",
        invalidLink: "L'enllaç no és vàlid o ha caducat",
        requestNewLink: "Sol·licitar un enllaç nou",
        backToLogin: "Tornar a l'inici de sessió"
    },

    errorPage: {
        title: "Error en accedir a la ruta seleccionada",
        returnHome: "Tornar a l'inici"
    },

    Sidebar: {
        home: 'Inici',
        profile: "Perfil",
        notifications: 'Notificacions',
        chat: 'Chat',
        messages: "Missatges",
        admin: 'Administració',
        logout: 'Tancar Sessió'
    },

    Admin: {
        title: "Panell d'administració",
        users: "Usuaris",
        whitelist: "Llista d'accés",
        moderation: "Moderació",
        appearance: "Aparença",
        snow_title: "Efecte neu",
        snow_description: "Mostra flocs de neu animats a tota l'aplicació. És només decoratiu.",
        snow_active: "Activat",
        snow_inactive: "Desactivat",
        ok_snow: "Aparença actualitzada",
        search: "Cerca per nom o email",
        filter_comunidad: "Comunitat",
        filter_baneado: "Estat",
        all: "tots",
        active: "Actiu",
        banned: "Banejat",
        filter: "Filtrar",
        clear: "Netejar",
        create_user: "Crear usuari",
        create_user_hint: "El compte quedarà verificat i sense llista d'accés. La contrasenya ha de tenir almenys 8 caràcters.",
        nickname: "Nom d'usuari",
        email: "Email",
        password: "Contrasenya",
        communities: "Comunitats",
        communities_of: "Comunitats de",
        ban: "Banejar",
        unban: "Desbanejar",
        delete: "Eliminar",
        confirm: "Confirmar",
        cancel: "Cancel·lar",
        save: "Guardar",
        chats_afectados: "S'esborraran {n} converses que ja no tindrien comunitat en comú.",
        no_results: "No hi ha resultats.",
        loading: "Carregant...",
        verified: "Verificat",
        min_one_community: "Tria almenys una comunitat.",
        confirm_ban: "Vols banejar aquest compte? Es tancarà la seva sessió.",
        confirm_unban: "Vols desbanejar aquest compte?",
        confirm_delete: "Vols eliminar el compte de",
        previous: "Anterior",
        next: "Següent",
        ok_create_user: "Usuari creat correctament",
        ok_communities: "Comunitats actualitzades. Converses eliminades:",
        ok_ban: "Usuari banejat",
        ok_unban: "Usuari desbanejat",
        ok_delete_user: "Usuari eliminat",
        ok_create_email: "Correu autoritzat",
        ok_delete_email: "Correu eliminat de la llista",
        ok_delete_post: "Publicació eliminada",
        ok_delete_comment: "Comentari eliminat",
        used: "Usat",
        available: "Disponible",
        add_email: "Autoritzar correu",
        whitelist_hint: "Aquests correus es poden registrar encara que no pertanyin al domini de l'institut.",
        confirm_delete_email: "Vols treure de la llista el correu",
        community: "Comunitat",
        no_posts: "No hi ha publicacions en aquesta comunitat.",
        unknown_author: "Autor desconegut",
        comments: "comentaris",
        show_comments: "Veure comentaris",
        hide_comments: "Amagar comentaris",
        no_comments: "No hi ha comentaris.",
        account_type: "Tipus de compte",
        type_user: "Usuari normal",
        type_demo: "Compte de demostració",
        demo_hint: "El compte demo pot llegir les zones marcades. L'escriptura està desactivada per defecte i mai pot fer servir el xat.",
        permissions: "Permisos",
        permissions_of: "Permisos de",
        writing: "Permetre escriptura",
        zones: "Zones visibles",
        zona_muro: "Mur",
        zona_comentarios: "Comentaris",
        zona_chat: "Xat",
        zona_perfil: "Perfil",
        zona_notificaciones: "Notificacions",
        ok_permissions: "Permisos actualitzats"
    },

    Demo: {
        banner: "Compte de demostració: només lectura",
        noZones: "L'administrador no ha habilitat cap zona per a aquest compte.",
        card_title: "Vols provar MVMood?",
        card_text: "Entra amb el compte de demostració i explora la comunitat demo.",
        card_button: "Prova la demo",
        card_loading: "Entrant a la demo...",
        card_note: "Contingut fictici. Només lectura per defecte.",
        card_error: "No s'ha pogut entrar a la demo. Torna-ho a provar.",
        card_unavailable: "La demo no està disponible en aquest moment.",
        card_rate_limited: "Massa intents. Espera un minut i torna-ho a provar."
    },

    HomePage: {
        no_posts: 'No hi ha publicacions encara. Sigues el primer en publicar!',
        no_posts_comunidad: 'Encara no hi ha publicacions en aquesta comunitat.',
        create_post: "Nova publicació",
        cancel: "Cancel·lar",
        adminCannotPost: "Els administradors no poden crear publicacions."
    },

    Comunidades: {
        title: "Comunitats",
        instituto: "Institut",
        daw: "Antics alumnes",
        demo: "Demo"
    },

    CreatePostForm: {
        create: 'Nova publicació',
        share_your_updates: "Comparteix les teves novetats...",
        send: 'Enviar'
    },

    Post: {
        no_comments_yet: "No hi ha comentaris",
        likes: "M\'agrada",
        comment: "Comentar",
        edit: 'Editar',
        report: "Reportar",
        type_message: 'Escriu un missatge...',
        comments: 'Comentaris',
        save: "Guardar",
        cancel: "Cancel·lar",
        delete: 'Eliminar',
        sure_delete_post: "¿Segur que vols eliminar aquesta publicació?",
        sure_delete_comment: "Segur que vols eliminar aquest comentari?",
    },

    NotificationsPage: {
        notifications: 'Notificacions',
        no_notifications: 'No hi ha notificacions encara.',
    },

    ProfilePage: {
        errorServerConnectionProfile: "Error de conexió amb el servidor: ",
        settings: 'Configuració',
        profile_edit: 'Editar perfil',
        nickname: "Nom d'usuari",
        save: "Guardar",
        cancel: "Cancel·lar",
        change_password: 'Canviar contrasenya',
        terms_conditions: 'Termes i condicions',
        delete_account: 'Eliminar compte',
        about: 'Sobre MVMood',
        about_title: 'Sobre MVMood',
        about_p1: "MVMood és la xarxa social de l'institut MVM. Neix perquè l'alumnat i el professorat puguin compartir novetats, resoldre dubtes i mantenir-se en contacte dins del centre.",
        about_p2: "Des de MVMood pots publicar al mur, comentar i fer «m'agrada» a les publicacions, parlar per xat privat i personalitzar el teu perfil.",
        about_p3: "L'accés està limitat a comptes amb correu de l'institut. El teu correu no es mostra a la resta d'usuaris i pots eliminar el teu compte des d'Ajustos quan vulguis.",
        about_credits: "Projecte desenvolupat per l'equip de MVMood.",
        current_password: "Contrasenya actual",
        new_password: "Nova contrasenya",
        repeat_password: "Repeteix la contrasenya",
        confirm_password: "Confirmar contrasenya",
        fill_all_fields: "S'han d'omplir tots el camps",
        password_mismatch: "Les contrasenyes no coincideixen",
        password_too_short: "Contrasenya massa curta",
        password_updated: "Contrasenya actualitzada",
        errorDeleteUser: "Error al eliminar el compte: ",
        okDeleteUser: "Compte eliminat correctament"
    },

    ChatPage: {
        chats: "Chats"
    },

    ChatNotifications: {
        unread_messages: "Missatges sense llegir"
    },

    Chat: {
        back: "Enrere",
        send: "Envia",
        demoNoWrite: "El compte de demostració no pot enviar missatges."
    },

    ConversacionesChat: {
        conversations: "Converses",
        loading_conversations: "Carregant converses...",
        no_conversations_yet: "Encara no n´hi han converses",
        no_messages_yet: "No hi ha missatges encara"
    },

    ChatUserList: {
        users: "Usuaris",
        no_users: "No hi ha usuaris en aquesta comunitat."
    },

    LanguageMenu: {
        english: "Anglès",
        spanish: "Castellà",
        catalan: "Català"
    },

    UserFunctions: {
        errorServerConnection: "Error al conectar amb el servidor: ",
        errorServerLogin: "Error del servidor al login: ",
        okLogin: "Login correcte: ",
        errorServerRegister: "Error en el registre: ",
        okRegister: "Registre correcte",
        errorServerResetPassword: "Error al actualitzar la contrasenya: ",
        okResetPassword: "Contrasenya actualitzada correctament",
        errorServerGetDataUserLogged: "Error al rebre dades d'usuari: ",
        okGetDataUserLogged: "Dades d'usuario rebuts correctament",
        errorServerUpdateNickname: "Error al rebre el Nickname actualitzat: ",
        okUpdateNickname: "Nickname actualitzat correctament",
        errorServerUpdatePassword: "Error al actualitzar la contrasenya: ",
        okUpdatePassword: "Contrasenya actualitzada correctament",
        errorForgotPassword: "No s'ha pogut enviar l'enllaç: ",
        okForgotPassword: "Si el correu està registrat, rebràs un enllaç per restablir la contrasenya.",
        errorConfirmResetPassword: "No s'ha pogut restablir la contrasenya: ",
        okConfirmResetPassword: "Contrasenya restablerta correctament. Torna a iniciar sessió."
    },

    errorPosts: {
        errorServerConnectionPosts: "Error al conectar amb el servidor: ",
        errorServerLoadPosts: "Error al carregar els POSTS: ",
        okLoadPosts: "POSTS carregats correctament",
        errorServerCreatePost: "Error a la creació del POST: ",
        okCreatePost: "Publicació creada correctament",
        errorServerDeletePost: "Error eliminant el POST: ",
        okDeletePost: "Publicació eliminada correctament",
        errorServerUpdatePost: "Error a la edició del POST: ",
        okUpdatePost: "Publicaci editada correctament"
    },

    errorLikes: {
        errorServerConnectionLikes: "Error al conectar amb el servidor: ",
        errorLike: "Error al processar el LIKE: ",
        okLike: "LIKE processat correctament"
    },

    errorComments: {
        errorServerConnectionComments: "Error a la petici al servidor: ",
        errorLoadingComments: "Error caregant les comentaris: ",
        okCreateComment: "Comentari creat correctament",
        errorCreatingComment: "Error creant el comentari: ",
        okDeleteComment: "Comentari eliminat correctament",
        errorDeletingComment: "Error eliminant el comentari: "
    },

    errorChat: {
        errorServerConnectionChat: "Error al conectar amb el servidor: ",
        errorReturnChat: "El chat retornat no és vàlid: ",
        errorFormatoInesperado: "Format inesperat no correcte: ",
        okLiveMessageReceived: "Missatge en viu rebut: ",
        ignoredMessage: "Missatge ignorat, ya existeix a la llista",
        renderedChat: "Chat actualitza´t",
        errorConversacionesChat: "Resposta inesperada del servidor: ",
        errorReceivedListUsers: "Error al rebre la llista d'usuaris: ",
        errorNoComunidad: "No pots iniciar una conversa amb algú d'una altra comunitat."
    }
};

export default cat;