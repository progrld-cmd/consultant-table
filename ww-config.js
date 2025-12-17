export default {
  editor: {
    label: {
      en: "Consultant Table",
      fr: "Table des Consultants",
    },
    icon: "table",
  },
  properties: {
    // Header settings
    title: {
      label: { en: "Title", fr: "Titre" },
      type: "Text",
      section: "settings",
      defaultValue: "Gestion des consultants",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Title text for the table header",
      },
      /* wwEditor:end */
    },
    addButtonText: {
      label: { en: "Add Button Text", fr: "Texte du bouton Ajouter" },
      type: "Text",
      section: "settings",
      defaultValue: "Ajouter un consultant",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Text for the add button",
      },
      /* wwEditor:end */
    },
    searchPlaceholder: {
      label: { en: "Search Placeholder", fr: "Placeholder recherche" },
      type: "Text",
      section: "settings",
      defaultValue: "Rechercher un consultant...",
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: "string",
        tooltip: "Placeholder text for search input",
      },
      /* wwEditor:end */
    },

    // Data - Consultants Array
    consultants: {
      label: { en: "Consultants", fr: "Consultants" },
      type: "Array",
      section: "settings",
      bindable: true,
      defaultValue: [
        {
          id: "1",
          firstName: "Marie",
          lastName: "Dubois",
          email: "marie.dubois@gonabi.fr",
          beneficiaires: 12,
          parcours: 18,
          isActive: true,
          lastConnection: "Il y a 2h",
          avatarColor: "#e91e63",
        },
        {
          id: "2",
          firstName: "Thomas",
          lastName: "Leroux",
          email: "thomas.leroux@gonabi.fr",
          beneficiaires: 15,
          parcours: 22,
          isActive: true,
          lastConnection: "Il y a 5h",
          avatarColor: "#00bcd4",
        },
        {
          id: "3",
          firstName: "Sophie",
          lastName: "Martin",
          email: "sophie.martin@gonabi.fr",
          beneficiaires: 10,
          parcours: 14,
          isActive: true,
          lastConnection: "Aujourd'hui",
          avatarColor: "#9c27b0",
        },
        {
          id: "4",
          firstName: "Lucas",
          lastName: "Bernard",
          email: "lucas.bernard@gonabi.fr",
          beneficiaires: 8,
          parcours: 12,
          isActive: false,
          lastConnection: "Il y a 3 jours",
          avatarColor: "#ff9800",
        },
        {
          id: "5",
          firstName: "Emma",
          lastName: "Petit",
          email: "emma.petit@gonabi.fr",
          beneficiaires: 14,
          parcours: 20,
          isActive: true,
          lastConnection: "Il y a 1h",
          avatarColor: "#4caf50",
        },
        {
          id: "6",
          firstName: "Karim",
          lastName: "Hassan",
          email: "karim.hassan@gonabi.fr",
          beneficiaires: 11,
          parcours: 16,
          isActive: true,
          lastConnection: "Il y a 4h",
          avatarColor: "#2196f3",
        },
      ],
      options: {
        expandable: true,
        getItemLabel(item) {
          return `${item?.firstName || ""} ${item?.lastName || ""}`.trim() || `Consultant ${item?.id || "Unknown"}`;
        },
        item: {
          type: "Object",
          defaultValue: {
            id: "",
            firstName: "",
            lastName: "",
            email: "",
            beneficiaires: 0,
            parcours: 0,
            isActive: true,
            lastConnection: "",
            avatarColor: "#607d8b",
          },
          options: {
            item: {
              id: { label: { en: "ID" }, type: "Text" },
              firstName: { label: { en: "First Name", fr: "Prénom" }, type: "Text" },
              lastName: { label: { en: "Last Name", fr: "Nom" }, type: "Text" },
              email: { label: { en: "Email" }, type: "Text" },
              beneficiaires: { label: { en: "Beneficiaries", fr: "Bénéficiaires" }, type: "Number" },
              parcours: { label: { en: "Courses", fr: "Parcours" }, type: "Number" },
              isActive: { label: { en: "Active", fr: "Actif" }, type: "OnOff" },
              lastConnection: { label: { en: "Last Connection", fr: "Dernière connexion" }, type: "Text" },
              avatarColor: { label: { en: "Avatar Color", fr: "Couleur avatar" }, type: "Color" },
            },
          },
        },
      },
      /* wwEditor:start */
      bindingValidation: {
        type: "array",
        tooltip: "Array of consultant objects",
      },
      /* wwEditor:end */
    },

    // Formula mappings for dynamic field resolution
    consultantIdFormula: {
      label: { en: "ID Field" },
      type: "Formula",
      section: "settings",
      options: (content) => ({
        template: Array.isArray(content.consultants) && content.consultants.length > 0 ? content.consultants[0] : null,
      }),
      defaultValue: {
        type: "f",
        code: "context.mapping?.['id']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.consultants) || !content.consultants?.length || !boundProps.consultants,
    },
    consultantFirstNameFormula: {
      label: { en: "First Name Field", fr: "Champ Prénom" },
      type: "Formula",
      section: "settings",
      options: (content) => ({
        template: Array.isArray(content.consultants) && content.consultants.length > 0 ? content.consultants[0] : null,
      }),
      defaultValue: {
        type: "f",
        code: "context.mapping?.['firstName']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.consultants) || !content.consultants?.length || !boundProps.consultants,
    },
    consultantLastNameFormula: {
      label: { en: "Last Name Field", fr: "Champ Nom" },
      type: "Formula",
      section: "settings",
      options: (content) => ({
        template: Array.isArray(content.consultants) && content.consultants.length > 0 ? content.consultants[0] : null,
      }),
      defaultValue: {
        type: "f",
        code: "context.mapping?.['lastName']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.consultants) || !content.consultants?.length || !boundProps.consultants,
    },
    consultantEmailFormula: {
      label: { en: "Email Field", fr: "Champ Email" },
      type: "Formula",
      section: "settings",
      options: (content) => ({
        template: Array.isArray(content.consultants) && content.consultants.length > 0 ? content.consultants[0] : null,
      }),
      defaultValue: {
        type: "f",
        code: "context.mapping?.['email']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.consultants) || !content.consultants?.length || !boundProps.consultants,
    },
    consultantBeneficiairesFormula: {
      label: { en: "Beneficiaries Field", fr: "Champ Bénéficiaires" },
      type: "Formula",
      section: "settings",
      options: (content) => ({
        template: Array.isArray(content.consultants) && content.consultants.length > 0 ? content.consultants[0] : null,
      }),
      defaultValue: {
        type: "f",
        code: "context.mapping?.['beneficiaires']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.consultants) || !content.consultants?.length || !boundProps.consultants,
    },
    consultantParcoursFormula: {
      label: { en: "Courses Field", fr: "Champ Parcours" },
      type: "Formula",
      section: "settings",
      options: (content) => ({
        template: Array.isArray(content.consultants) && content.consultants.length > 0 ? content.consultants[0] : null,
      }),
      defaultValue: {
        type: "f",
        code: "context.mapping?.['parcours']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.consultants) || !content.consultants?.length || !boundProps.consultants,
    },
    consultantIsActiveFormula: {
      label: { en: "Active Field", fr: "Champ Actif" },
      type: "Formula",
      section: "settings",
      options: (content) => ({
        template: Array.isArray(content.consultants) && content.consultants.length > 0 ? content.consultants[0] : null,
      }),
      defaultValue: {
        type: "f",
        code: "context.mapping?.['isActive']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.consultants) || !content.consultants?.length || !boundProps.consultants,
    },
    consultantLastConnectionFormula: {
      label: { en: "Last Connection Field", fr: "Champ Dernière connexion" },
      type: "Formula",
      section: "settings",
      options: (content) => ({
        template: Array.isArray(content.consultants) && content.consultants.length > 0 ? content.consultants[0] : null,
      }),
      defaultValue: {
        type: "f",
        code: "context.mapping?.['lastConnection']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.consultants) || !content.consultants?.length || !boundProps.consultants,
    },
    consultantAvatarColorFormula: {
      label: { en: "Avatar Color Field", fr: "Champ Couleur avatar" },
      type: "Formula",
      section: "settings",
      options: (content) => ({
        template: Array.isArray(content.consultants) && content.consultants.length > 0 ? content.consultants[0] : null,
      }),
      defaultValue: {
        type: "f",
        code: "context.mapping?.['avatarColor']",
      },
      hidden: (content, sidepanelContent, boundProps) =>
        !Array.isArray(content.consultants) || !content.consultants?.length || !boundProps.consultants,
    },

    // Filter options
    filterOptions: {
      label: { en: "Filter Options", fr: "Options de filtre" },
      type: "Array",
      section: "settings",
      bindable: true,
      defaultValue: [
        { value: "all", label: "Tous" },
        { value: "active", label: "Actifs" },
        { value: "inactive", label: "Inactifs" },
      ],
      options: {
        expandable: true,
        getItemLabel(item) {
          return item?.label || `Option ${item?.value || "Unknown"}`;
        },
        item: {
          type: "Object",
          defaultValue: { value: "", label: "" },
          options: {
            item: {
              value: { label: { en: "Value", fr: "Valeur" }, type: "Text" },
              label: { label: { en: "Label" }, type: "Text" },
            },
          },
        },
      },
      /* wwEditor:start */
      bindingValidation: {
        type: "array",
        tooltip: "Array of filter options with value and label",
      },
      /* wwEditor:end */
    },

    // Column labels
    columnConsultant: {
      label: { en: "Column: Consultant" },
      type: "Text",
      section: "settings",
      defaultValue: "Consultant",
      bindable: true,
    },
    columnEmail: {
      label: { en: "Column: Email" },
      type: "Text",
      section: "settings",
      defaultValue: "Email",
      bindable: true,
    },
    columnBeneficiaires: {
      label: { en: "Column: Beneficiaries", fr: "Colonne: Bénéficiaires" },
      type: "Text",
      section: "settings",
      defaultValue: "Bénéficiaires",
      bindable: true,
    },
    columnParcours: {
      label: { en: "Column: Courses", fr: "Colonne: Parcours" },
      type: "Text",
      section: "settings",
      defaultValue: "Parcours",
      bindable: true,
    },
    columnStatut: {
      label: { en: "Column: Status", fr: "Colonne: Statut" },
      type: "Text",
      section: "settings",
      defaultValue: "Statut",
      bindable: true,
    },
    columnLastConnection: {
      label: { en: "Column: Last Connection", fr: "Colonne: Dernière connexion" },
      type: "Text",
      section: "settings",
      defaultValue: "Dernière connexion",
      bindable: true,
    },
    columnActions: {
      label: { en: "Column: Actions" },
      type: "Text",
      section: "settings",
      defaultValue: "Actions",
      bindable: true,
    },

    // Status labels
    activeLabel: {
      label: { en: "Active Label", fr: "Label Actif" },
      type: "Text",
      section: "settings",
      defaultValue: "Actif",
      bindable: true,
    },
    inactiveLabel: {
      label: { en: "Inactive Label", fr: "Label Inactif" },
      type: "Text",
      section: "settings",
      defaultValue: "Inactif",
      bindable: true,
    },

    // Styling
    primaryColor: {
      label: { en: "Primary Color", fr: "Couleur principale" },
      type: "Color",
      section: "style",
      defaultValue: "#14b8a6",
      bindable: true,
    },
    activeStatusColor: {
      label: { en: "Active Status Color", fr: "Couleur statut actif" },
      type: "Color",
      section: "style",
      defaultValue: "#14b8a6",
      bindable: true,
    },
    inactiveStatusColor: {
      label: { en: "Inactive Status Color", fr: "Couleur statut inactif" },
      type: "Color",
      section: "style",
      defaultValue: "#f87171",
      bindable: true,
    },
    headerBackground: {
      label: { en: "Header Background", fr: "Fond en-tête" },
      type: "Color",
      section: "style",
      defaultValue: "#f8fafc",
      bindable: true,
    },
    borderColor: {
      label: { en: "Border Color", fr: "Couleur bordure" },
      type: "Color",
      section: "style",
      defaultValue: "#e2e8f0",
      bindable: true,
    },
    rowHoverColor: {
      label: { en: "Row Hover Color", fr: "Couleur survol ligne" },
      type: "Color",
      section: "style",
      defaultValue: "#f1f5f9",
      bindable: true,
    },
    textColor: {
      label: { en: "Text Color", fr: "Couleur texte" },
      type: "Color",
      section: "style",
      defaultValue: "#334155",
      bindable: true,
    },
    secondaryTextColor: {
      label: { en: "Secondary Text Color", fr: "Couleur texte secondaire" },
      type: "Color",
      section: "style",
      defaultValue: "#64748b",
      bindable: true,
    },

    // Actions visibility
    showViewAction: {
      label: { en: "Show View Action", fr: "Afficher action Voir" },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
    },
    showEditAction: {
      label: { en: "Show Edit Action", fr: "Afficher action Modifier" },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
    },
    showDeleteAction: {
      label: { en: "Show Delete Action", fr: "Afficher action Supprimer" },
      type: "OnOff",
      section: "settings",
      defaultValue: true,
      bindable: true,
    },
  },
  triggerEvents: [
    {
      name: "add-click",
      label: { en: "On Add Click", fr: "Au clic sur Ajouter" },
      event: {},
    },
    {
      name: "view-click",
      label: { en: "On View Click", fr: "Au clic sur Voir" },
      event: { consultant: null },
    },
    {
      name: "edit-click",
      label: { en: "On Edit Click", fr: "Au clic sur Modifier" },
      event: { consultant: null },
    },
    {
      name: "delete-click",
      label: { en: "On Delete Click", fr: "Au clic sur Supprimer" },
      event: { consultant: null },
    },
    {
      name: "search-change",
      label: { en: "On Search Change", fr: "Au changement de recherche" },
      event: { searchValue: "" },
    },
    {
      name: "filter-change",
      label: { en: "On Filter Change", fr: "Au changement de filtre" },
      event: { filterValue: "" },
    },
  ],
};
