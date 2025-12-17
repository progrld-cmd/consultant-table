<template>
  <div class="consultant-table" :style="cssVariables">
    <!-- Header -->
    <div class="table-header">
      <div class="header-left">
        <h2 class="title">{{ content?.title || 'Gestion des consultants' }}</h2>
        <span class="count">{{ filteredConsultants?.length || 0 }} consultants</span>
      </div>
      <button class="add-button" @click="handleAddClick">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <line x1="19" y1="8" x2="19" y2="14"></line>
          <line x1="22" y1="11" x2="16" y2="11"></line>
        </svg>
        {{ content?.addButtonText || 'Ajouter un consultant' }}
      </button>
    </div>

    <!-- Search and Filter Bar -->
    <div class="search-filter-bar">
      <div class="search-container">
        <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          class="search-input"
          :placeholder="content?.searchPlaceholder || 'Rechercher un consultant...'"
          :value="searchValue"
          @input="handleSearchInput"
        />
      </div>
      <div class="filter-container">
        <svg class="filter-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"></polygon>
        </svg>
        <select class="filter-select" :value="filterValue" @change="handleFilterChange">
          <option
            v-for="option in filterOptionsComputed"
            :key="option?.value"
            :value="option?.value"
          >
            {{ option?.label || option?.value }}
          </option>
        </select>
        <svg class="dropdown-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6,9 12,15 18,9"></polyline>
        </svg>
      </div>
    </div>

    <!-- Table -->
    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>{{ content?.columnConsultant || 'Consultant' }}</th>
            <th>{{ content?.columnEmail || 'Email' }}</th>
            <th class="center">{{ content?.columnBeneficiaires || 'Bénéficiaires' }}</th>
            <th class="center">{{ content?.columnParcours || 'Parcours' }}</th>
            <th class="center">{{ content?.columnStatut || 'Statut' }}</th>
            <th>{{ content?.columnLastConnection || 'Dernière connexion' }}</th>
            <th class="center">{{ content?.columnActions || 'Actions' }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="consultant in filteredConsultants"
            :key="consultant?.id"
            class="table-row"
          >
            <td class="consultant-cell">
              <div
                class="avatar"
                :style="{ backgroundColor: consultant?.avatarColor || '#607d8b' }"
              >
                {{ getInitials(consultant?.firstName, consultant?.lastName) }}
              </div>
              <span class="consultant-name">
                {{ consultant?.firstName || '' }} {{ consultant?.lastName || '' }}
              </span>
            </td>
            <td class="email-cell">{{ consultant?.email || '' }}</td>
            <td class="center">{{ consultant?.beneficiaires ?? 0 }}</td>
            <td class="center">{{ consultant?.parcours ?? 0 }}</td>
            <td class="center">
              <span
                class="status-badge"
                :class="consultant?.isActive ? 'active' : 'inactive'"
              >
                {{ consultant?.isActive ? (content?.activeLabel || 'Actif') : (content?.inactiveLabel || 'Inactif') }}
              </span>
            </td>
            <td class="last-connection">{{ consultant?.lastConnection || '' }}</td>
            <td class="actions-cell">
              <button
                v-if="content?.showViewAction !== false"
                class="action-btn view"
                @click="handleViewClick(consultant)"
                title="Voir"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </button>
              <button
                v-if="content?.showEditAction !== false"
                class="action-btn edit"
                @click="handleEditClick(consultant)"
                title="Modifier"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </button>
              <button
                v-if="content?.showDeleteAction !== false"
                class="action-btn delete"
                @click="handleDeleteClick(consultant)"
                title="Supprimer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </td>
          </tr>
          <tr v-if="!filteredConsultants?.length" class="empty-row">
            <td colspan="7" class="empty-message">
              Aucun consultant trouvé
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { computed, ref, watch } from 'vue';

export default {
  props: {
    uid: { type: String, required: true },
    content: { type: Object, required: true },
    /* wwEditor:start */
    wwEditorState: { type: Object },
    /* wwEditor:end */
  },
  emits: ['trigger-event'],
  setup(props, { emit }) {
    // Internal state for search and filter
    const { value: searchValue, setValue: setSearchValue } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'searchValue',
      type: 'string',
      defaultValue: '',
    });

    const { value: filterValue, setValue: setFilterValue } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'filterValue',
      type: 'string',
      defaultValue: 'all',
    });

    const { value: selectedConsultant, setValue: setSelectedConsultant } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'selectedConsultant',
      type: 'object',
      defaultValue: null,
    });

    // Process consultants with formula mapping support
    const processedConsultants = computed(() => {
      const consultants = props.content?.consultants || [];
      if (!Array.isArray(consultants)) return [];

      const { resolveMappingFormula } = wwLib.wwFormula.useFormula();

      return consultants.map((item, index) => {
        const id = resolveMappingFormula(props.content?.consultantIdFormula, item) ?? item?.id ?? `consultant-${index}`;
        const firstName = resolveMappingFormula(props.content?.consultantFirstNameFormula, item) ?? item?.firstName ?? '';
        const lastName = resolveMappingFormula(props.content?.consultantLastNameFormula, item) ?? item?.lastName ?? '';
        const email = resolveMappingFormula(props.content?.consultantEmailFormula, item) ?? item?.email ?? '';
        const beneficiaires = resolveMappingFormula(props.content?.consultantBeneficiairesFormula, item) ?? item?.beneficiaires ?? 0;
        const parcours = resolveMappingFormula(props.content?.consultantParcoursFormula, item) ?? item?.parcours ?? 0;
        const isActive = resolveMappingFormula(props.content?.consultantIsActiveFormula, item) ?? item?.isActive ?? true;
        const lastConnection = resolveMappingFormula(props.content?.consultantLastConnectionFormula, item) ?? item?.lastConnection ?? '';
        const avatarColor = resolveMappingFormula(props.content?.consultantAvatarColorFormula, item) ?? item?.avatarColor ?? '#607d8b';

        return {
          id,
          firstName,
          lastName,
          email,
          beneficiaires: Number(beneficiaires) || 0,
          parcours: Number(parcours) || 0,
          isActive: Boolean(isActive),
          lastConnection,
          avatarColor,
          originalItem: item,
        };
      });
    });

    // Filter options
    const filterOptionsComputed = computed(() => {
      const options = props.content?.filterOptions;
      if (Array.isArray(options) && options.length > 0) {
        return options;
      }
      return [
        { value: 'all', label: 'Tous' },
        { value: 'active', label: 'Actifs' },
        { value: 'inactive', label: 'Inactifs' },
      ];
    });

    // Filtered consultants based on search and filter
    const filteredConsultants = computed(() => {
      let result = processedConsultants.value || [];

      // Apply search filter
      const search = (searchValue.value || '').toLowerCase().trim();
      if (search) {
        result = result.filter(c => {
          const fullName = `${c?.firstName || ''} ${c?.lastName || ''}`.toLowerCase();
          const email = (c?.email || '').toLowerCase();
          return fullName.includes(search) || email.includes(search);
        });
      }

      // Apply status filter
      const filter = filterValue.value || 'all';
      if (filter === 'active') {
        result = result.filter(c => c?.isActive === true);
      } else if (filter === 'inactive') {
        result = result.filter(c => c?.isActive === false);
      }

      return result;
    });

    // CSS Variables for styling
    const cssVariables = computed(() => ({
      '--primary-color': props.content?.primaryColor || '#14b8a6',
      '--active-status-color': props.content?.activeStatusColor || '#14b8a6',
      '--inactive-status-color': props.content?.inactiveStatusColor || '#f87171',
      '--header-background': props.content?.headerBackground || '#f8fafc',
      '--border-color': props.content?.borderColor || '#e2e8f0',
      '--row-hover-color': props.content?.rowHoverColor || '#f1f5f9',
      '--text-color': props.content?.textColor || '#334155',
      '--secondary-text-color': props.content?.secondaryTextColor || '#64748b',
    }));

    // Get initials from name
    const getInitials = (firstName, lastName) => {
      const first = (firstName || '').charAt(0).toUpperCase();
      const last = (lastName || '').charAt(0).toUpperCase();
      return `${first}${last}` || '??';
    };

    // Event handlers
    const handleSearchInput = (event) => {
      const value = event?.target?.value || '';
      setSearchValue(value);
      emit('trigger-event', {
        name: 'search-change',
        event: { searchValue: value },
      });
    };

    const handleFilterChange = (event) => {
      const value = event?.target?.value || 'all';
      setFilterValue(value);
      emit('trigger-event', {
        name: 'filter-change',
        event: { filterValue: value },
      });
    };

    const handleAddClick = () => {
      emit('trigger-event', {
        name: 'add-click',
        event: {},
      });
    };

    const handleViewClick = (consultant) => {
      setSelectedConsultant(consultant?.originalItem || consultant);
      emit('trigger-event', {
        name: 'view-click',
        event: { consultant: consultant?.originalItem || consultant },
      });
    };

    const handleEditClick = (consultant) => {
      setSelectedConsultant(consultant?.originalItem || consultant);
      emit('trigger-event', {
        name: 'edit-click',
        event: { consultant: consultant?.originalItem || consultant },
      });
    };

    const handleDeleteClick = (consultant) => {
      setSelectedConsultant(consultant?.originalItem || consultant);
      emit('trigger-event', {
        name: 'delete-click',
        event: { consultant: consultant?.originalItem || consultant },
      });
    };

    return {
      searchValue,
      filterValue,
      filterOptionsComputed,
      filteredConsultants,
      cssVariables,
      getInitials,
      handleSearchInput,
      handleFilterChange,
      handleAddClick,
      handleViewClick,
      handleEditClick,
      handleDeleteClick,
    };
  },
};
</script>

<style lang="scss" scoped>
.consultant-table {
  width: 100%;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border-color);
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
}

.count {
  font-size: 13px;
  color: var(--secondary-text-color);
}

.add-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: scale(0.98);
  }

  svg {
    flex-shrink: 0;
  }
}

.search-filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  gap: 16px;
  border-bottom: 1px solid var(--border-color);
}

.search-container {
  position: relative;
  flex: 1;
  max-width: 400px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--secondary-text-color);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 10px 12px 10px 40px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-color);
  background: #fff;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: var(--secondary-text-color);
  }

  &:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1);
  }
}

.filter-container {
  position: relative;
  display: flex;
  align-items: center;
}

.filter-icon {
  position: absolute;
  left: 12px;
  color: var(--secondary-text-color);
  pointer-events: none;
}

.filter-select {
  appearance: none;
  padding: 10px 36px 10px 36px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-color);
  background: #fff;
  cursor: pointer;
  min-width: 120px;

  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }
}

.dropdown-icon {
  position: absolute;
  right: 12px;
  color: var(--secondary-text-color);
  pointer-events: none;
}

.table-container {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;

  th, td {
    padding: 14px 16px;
    text-align: left;
    white-space: nowrap;
  }

  th {
    background: var(--header-background);
    font-size: 12px;
    font-weight: 600;
    color: var(--secondary-text-color);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border-bottom: 1px solid var(--border-color);

    &.center {
      text-align: center;
    }
  }

  td {
    font-size: 14px;
    color: var(--text-color);
    border-bottom: 1px solid var(--border-color);

    &.center {
      text-align: center;
    }
  }
}

.table-row {
  transition: background-color 0.15s;

  &:hover {
    background-color: var(--row-hover-color);
  }

  &:last-child td {
    border-bottom: none;
  }
}

.consultant-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.consultant-name {
  font-weight: 500;
  color: var(--text-color);
}

.email-cell {
  color: var(--secondary-text-color);
}

.last-connection {
  color: var(--secondary-text-color);
}

.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;

  &.active {
    background: rgba(20, 184, 166, 0.1);
    color: var(--active-status-color);
    border: 1px solid var(--active-status-color);
  }

  &.inactive {
    background: rgba(248, 113, 113, 0.1);
    color: var(--inactive-status-color);
    border: 1px solid var(--inactive-status-color);
  }
}

.actions-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;

  svg {
    stroke: var(--secondary-text-color);
    transition: stroke 0.15s;
  }

  &:hover {
    background: var(--header-background);

    svg {
      stroke: var(--text-color);
    }
  }

  &.view:hover svg {
    stroke: var(--primary-color);
  }

  &.edit:hover svg {
    stroke: #3b82f6;
  }

  &.delete:hover svg {
    stroke: var(--inactive-status-color);
  }
}

.empty-row {
  .empty-message {
    text-align: center;
    padding: 40px 16px;
    color: var(--secondary-text-color);
    font-style: italic;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .table-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .add-button {
    width: 100%;
    justify-content: center;
  }

  .search-filter-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .search-container {
    max-width: none;
  }

  .filter-container {
    width: 100%;
  }

  .filter-select {
    width: 100%;
  }
}
</style>
