type __EmptyParameters = {
  path?: never;
  query?: never;
  header?: never;
  cookie?: never;
};
type __ResponseHeaders = {
  [name: string]: unknown;
};
type __RequiredOnObjects<T, K extends PropertyKey> =
  T extends readonly unknown[]
    ? T
    : T extends object
      ? T & { [P in keyof T as P extends K ? P : never]-?: Exclude<T[P], undefined> }
      : T;
type __DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type __OmitDiscriminator<T, K extends PropertyKey> =
  T extends readonly unknown[]
    ? T
    : T extends object
      ? Omit<T, K>
      : T;
type __Discriminated<T, K extends PropertyKey, V> =
  T extends readonly unknown[]
    ? T
    : T extends object
      ? __DistributiveOmit<T, K> & { [P in K]: V }
      : T;

export interface components {
  schemas: {
    "AppAclGetRight": {
      "recordImportable"?: boolean;
      "appEditable"?: boolean;
      "recordExportable"?: boolean;
      "recordAddable"?: boolean;
      "recordViewable"?: boolean;
      "recordEditable"?: boolean;
      "includeSubs"?: boolean;
      "recordDeletable"?: boolean;
      "entity"?: {
        "code"?: (string) | null;
        "type"?: "USER" | "ORGANIZATION" | "GROUP" | "CREATOR";
      };
    };
    "AppAclPutRight": {
      /**
       * The file import permission of the entity.
       * The record add permissions must also be enabled to set this value as `true`.
       * - `true`: Files will be importable
       * - `false`: Files will not be importable
       * If ignored, this value is false.
       */
      "recordImportable"?: boolean;
      /**
       * The App management permission of the entity.
       * - The App's settings will be accessible.
       * - The App's settings will not be accessible.
       * If ignored, this value is false.
       */
      "appEditable"?: boolean;
      /**
       * The file export permission of the entity.
       * - `true`: Files will be exportable
       * - `false`: Files will not be exportable
       * If ignored, this value is false.
       */
      "recordExportable"?: boolean;
      /**
       * The record add permission of the entity
       * - `true`: Records can be added.
       * - `false`: Records cannot be added.
       * If ignored, this value is false.
       */
      "recordAddable"?: boolean;
      /**
       * The record view permission of the entity.
       * - `true`: Records will be viewable.
       * - `false`: Records will not be viewable.
       * If ignored, this value is false.
       */
      "recordViewable"?: boolean;
      /**
       * The record edit permission of the entity.
       * The record view permissions must also be enabled to set this value as `true`.
       * - `true`: Records will be editable.
       * - `false`: Records will not be editable.
       * If ignored, this value is false.
       */
      "recordEditable"?: boolean;
      /**
       * The record delete permission of the entity.
       * The record view permissions must also be enabled to set this value as `true`.
       * - `true`: Records will be deletable.
       * - `false`: Records will not be deletable.
       * If ignored, this value is false.
       */
      "recordDeletable"?: boolean;
      /**
       * The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.
       * - `true`: Permissions will be inherited.
       * - `false`: Permissions will not be inherited.
       * If ignored, this value is false.
       */
      "includeSubs"?: boolean;
      /**
       * An object containing data of the entity the permission is granted to.
       */
      "entity": {
        /**
         * The code of the entity the permission is granted to.
         * To specify guest space users, add the string "guest/" before the guest's log in name.
         * If the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.
         * If "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.
         */
        "code"?: string;
        /**
         * The type of the entity the permission will be granted to.
         * - **USER**: User
         * - **GROUP**: Group
         * - **ORGANIZATION**: Department
         * - **CREATOR**: The creator of the App
         */
        "type": "USER" | "ORGANIZATION" | "GROUP" | "CREATOR";
      };
    };
    "AppActionsGetAction": {
      "mappings"?: Array<(components["schemas"]["AppActionsGetUrlMapping"] | components["schemas"]["AppActionsGetFieldMapping"]) & (Record<string, unknown>)>;
      "entities"?: Array<components["schemas"]["AppActionsGetEntity"]>;
      "name"?: string;
      "index"?: number;
      "id"?: number;
      "filterCond"?: string;
      "destApp"?: {
        "app"?: number;
        "code"?: string;
      };
    };
    "AppActionsGetEntity": {
      "code"?: string;
      "type"?: "USER" | "GROUP" | "ORGANIZATION";
    };
    "AppActionsGetFieldMapping": {
      "destField"?: string;
      "srcType"?: "FIELD";
      "srcField"?: string;
    };
    "AppActionsGetUrlMapping": {
      "destField"?: string;
      "srcType"?: "RECORD_URL";
    };
    "AppCustomizeGetFileContentForm": {
      "file": {
        "size"?: string;
        "name"?: string;
        "fileKey": string;
        "contentType"?: string;
      };
      "type": "URL" | "FILE";
    };
    "AppCustomizeGetUrlContentForm": {
      "type": "URL" | "FILE";
      "url": string;
    };
    "AppFormFieldsGetCalcFieldForm": {
      "noLabel"?: boolean;
      "unit"?: string;
      "expression"?: string;
      "code"?: string;
      "format"?: "NUMBER" | "NUMBER_DIGIT" | "DATETIME" | "DATE" | "TIME" | "HOUR_MINUTE" | "DAY_HOUR_MINUTE";
      "unitPosition"?: "BEFORE" | "AFTER";
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "displayScale"?: number;
      "hideExpression"?: boolean;
      "required"?: boolean;
    };
    "AppFormFieldsGetCategoryFieldForm": {
      "code"?: string;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "enabled"?: boolean;
    };
    "AppFormFieldsGetDateFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: string;
      "unique"?: boolean;
      "defaultNowValue"?: boolean;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "AppFormFieldsGetDatetimeFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: string;
      "unique"?: boolean;
      "defaultNowValue"?: boolean;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "AppFormFieldsGetDecimalFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "maxValue"?: number;
      "defaultValue"?: string;
      "unitPosition"?: "BEFORE" | "AFTER";
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
      "minValue"?: number;
      "unit"?: string;
      "unique"?: boolean;
      "displayScale"?: number;
      "digit"?: boolean;
    };
    "AppFormFieldsGetEditorFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: string;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "AppFormFieldsGetEntityForm": __Type606;
    "AppFormFieldsGetFieldMappingForm": __Type598;
    "AppFormFieldsGetFileFieldForm": __Type605;
    "AppFormFieldsGetGroupFieldForm": __Type604;
    "AppFormFieldsGetGroupSelectFieldForm": __Type608;
    "AppFormFieldsGetLinkFieldForm": __Type603;
    "AppFormFieldsGetLookupFieldForm": {
      "noLabel"?: boolean;
      "lookup"?: ({
        "lookupPickerFields"?: Array<string>;
        "relatedKeyField"?: string;
        "relatedApp"?: __Type587;
        "fieldMappings"?: Array<components["schemas"]["AppFormFieldsGetFieldMappingForm"]>;
        "sort"?: string;
        "filterCond"?: string;
      }) | null;
      "code"?: string;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "AppFormFieldsGetModifiedAtFieldForm": __Type600;
    "AppFormFieldsGetModifierFieldForm": __Type600;
    "AppFormFieldsGetMultipleCheckFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: Array<string>;
      "options"?: Record<string, components["schemas"]["AppFormFieldsGetOptionForm"]>;
      "label"?: string;
      "align"?: "HORIZONTAL" | "VERTICAL";
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "AppFormFieldsGetMultipleLineTextFieldForm": __Type602;
    "AppFormFieldsGetMultipleSelectFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: Array<string>;
      "options"?: Record<string, components["schemas"]["AppFormFieldsGetOptionForm"]>;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "AppFormFieldsGetOptionForm": __Type601;
    "AppFormFieldsGetOrganizationSelectFieldForm": __Type608;
    "AppFormFieldsGetRecordIdFieldForm": __Type600;
    "AppFormFieldsGetReferenceTableFieldForm": __Type599;
    "AppFormFieldsGetSingleCheckFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: string;
      "options"?: Record<string, components["schemas"]["AppFormFieldsGetOptionForm"]>;
      "label"?: string;
      "align"?: "HORIZONTAL" | "VERTICAL";
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "AppFormFieldsGetSingleLineTextFieldForm": __Type597;
    "AppFormFieldsGetSingleSelectFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: string;
      "options"?: Record<string, components["schemas"]["AppFormFieldsGetOptionForm"]>;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "AppFormFieldsGetStatusAssigneeFieldForm": __Type596;
    "AppFormFieldsGetStatusFieldForm": __Type596;
    "AppFormFieldsGetTableForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "label"?: string;
      "fields"?: __Container0;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
    };
    "AppFormFieldsGetTimeFieldForm": __Type595;
    "AppFormFieldsGetUserSelectFieldForm": __Type608;
    "AppFormLayoutGetCalcField": __Type575;
    "AppFormLayoutGetCreatedAtField": __Type575;
    "AppFormLayoutGetCreatorField": __Type575;
    "AppFormLayoutGetDateField": __Type575;
    "AppFormLayoutGetDatetimeField": __Type575;
    "AppFormLayoutGetDecimalField": __Type575;
    "AppFormLayoutGetEditorField": __Type580;
    "AppFormLayoutGetFileField": __Type575;
    "AppFormLayoutGetGroupRow": {
      "layout"?: Array<components["schemas"]["AppFormLayoutGetRow"]>;
      "code": string;
      "type": "ROW" | "SUBTABLE" | "GROUP";
    };
    "AppFormLayoutGetHrField": __Type582;
    "AppFormLayoutGetLabelField": __Type581;
    "AppFormLayoutGetLinkField": __Type575;
    "AppFormLayoutGetLookupField": __Type575;
    "AppFormLayoutGetModifiedAtField": __Type575;
    "AppFormLayoutGetModifierField": __Type575;
    "AppFormLayoutGetMultipleCheckField": __Type575;
    "AppFormLayoutGetMultipleLineTextField": __Type580;
    "AppFormLayoutGetMultipleSelectField": __Type575;
    "AppFormLayoutGetRecordIdField": __Type575;
    "AppFormLayoutGetReferenceTableField": __Type578;
    "AppFormLayoutGetRow": {
      "fields": Array<(
        components["schemas"]["AppFormLayoutGetLabelField"]
        | components["schemas"]["AppFormLayoutGetSingleLineTextField"]
        | components["schemas"]["AppFormLayoutGetMultipleLineTextField"]
        | components["schemas"]["AppFormLayoutGetEditorField"]
        | components["schemas"]["AppFormLayoutGetDecimalField"]
        | components["schemas"]["AppFormLayoutGetCalcField"]
        | components["schemas"]["AppFormLayoutGetMultipleCheckField"]
        | components["schemas"]["AppFormLayoutGetSingleCheckField"]
        | components["schemas"]["AppFormLayoutGetSingleSelectField"]
        | components["schemas"]["AppFormLayoutGetMultipleSelectField"]
        | components["schemas"]["AppFormLayoutGetFileField"]
        | components["schemas"]["AppFormLayoutGetDateField"]
        | components["schemas"]["AppFormLayoutGetDatetimeField"]
        | components["schemas"]["AppFormLayoutGetTimeField"]
        | components["schemas"]["AppFormLayoutGetUserSelectField"]
        | components["schemas"]["AppFormLayoutGetLinkField"]
        | components["schemas"]["AppFormLayoutGetLookupField"]
        | components["schemas"]["AppFormLayoutGetReferenceTableField"]
        | components["schemas"]["AppFormLayoutGetSpacerField"]
        | components["schemas"]["AppFormLayoutGetHrField"]
        | components["schemas"]["AppFormLayoutGetRecordIdField"]
        | components["schemas"]["AppFormLayoutGetCreatorField"]
        | components["schemas"]["AppFormLayoutGetCreatedAtField"]
        | components["schemas"]["AppFormLayoutGetModifierField"]
        | components["schemas"]["AppFormLayoutGetModifiedAtField"]
      ) & (Record<string, unknown>)>;
      "type": "ROW" | "SUBTABLE" | "GROUP";
    };
    "AppFormLayoutGetSingleCheckField": __Type575;
    "AppFormLayoutGetSingleLineTextField": __Type575;
    "AppFormLayoutGetSingleSelectField": __Type575;
    "AppFormLayoutGetSpacerField": __Type577;
    "AppFormLayoutGetSubtableRow": {
      "code": string;
      "fields": Array<(
        components["schemas"]["AppFormLayoutGetLabelField"]
        | components["schemas"]["AppFormLayoutGetSingleLineTextField"]
        | components["schemas"]["AppFormLayoutGetMultipleLineTextField"]
        | components["schemas"]["AppFormLayoutGetEditorField"]
        | components["schemas"]["AppFormLayoutGetDecimalField"]
        | components["schemas"]["AppFormLayoutGetCalcField"]
        | components["schemas"]["AppFormLayoutGetMultipleCheckField"]
        | components["schemas"]["AppFormLayoutGetSingleCheckField"]
        | components["schemas"]["AppFormLayoutGetSingleSelectField"]
        | components["schemas"]["AppFormLayoutGetMultipleSelectField"]
        | components["schemas"]["AppFormLayoutGetFileField"]
        | components["schemas"]["AppFormLayoutGetDateField"]
        | components["schemas"]["AppFormLayoutGetDatetimeField"]
        | components["schemas"]["AppFormLayoutGetTimeField"]
        | components["schemas"]["AppFormLayoutGetUserSelectField"]
        | components["schemas"]["AppFormLayoutGetLinkField"]
        | components["schemas"]["AppFormLayoutGetLookupField"]
        | components["schemas"]["AppFormLayoutGetReferenceTableField"]
        | components["schemas"]["AppFormLayoutGetSpacerField"]
        | components["schemas"]["AppFormLayoutGetHrField"]
        | components["schemas"]["AppFormLayoutGetRecordIdField"]
        | components["schemas"]["AppFormLayoutGetCreatorField"]
        | components["schemas"]["AppFormLayoutGetCreatedAtField"]
        | components["schemas"]["AppFormLayoutGetModifierField"]
        | components["schemas"]["AppFormLayoutGetModifiedAtField"]
      ) & (Record<string, unknown>)>;
      "type": "ROW" | "SUBTABLE" | "GROUP";
    };
    "AppFormLayoutGetTimeField": __Type575;
    "AppFormLayoutGetUserSelectField": __Type575;
    "AppNotificationsGeneralGetNotification": __Type570;
    "AppNotificationsPerRecordGetNotification": {
      "filterCond"?: string;
      "title"?: string;
      "targets"?: Array<components["schemas"]["AppNotificationsPerRecordGetTarget"]>;
    };
    "AppNotificationsPerRecordGetTarget": __Type549;
    "AppNotificationsReminderGetNotification": {
      "timing"?: (components["schemas"]["AppNotificationsReminderGetTimingRelative"] | components["schemas"]["AppNotificationsReminderGetTimingAbsolute"]) & (Record<string, unknown>);
      "filterCond"?: string;
      "title"?: string;
      "targets"?: Array<components["schemas"]["AppNotificationsReminderGetTarget"]>;
    };
    "AppNotificationsReminderGetTarget": __Type549;
    "AppNotificationsReminderGetTimingAbsolute": __Type569;
    "AppNotificationsReminderGetTimingRelative": __Type568;
    "AppPluginsGetPluginForm": __Type567;
    "AppReportsGetFieldAggregation": __Type566;
    "AppReportsGetGroup": {
      "code"?: string;
    };
    "AppReportsGetGroupDate": __Type565;
    "AppReportsGetGroupDateTime": __Type564;
    "AppReportsGetGroupTime": __Type563;
    "AppReportsGetPeriodDay": __Type562;
    "AppReportsGetPeriodHour": __Type561;
    "AppReportsGetPeriodMonth": __Type560;
    "AppReportsGetPeriodQuarter": __Type559;
    "AppReportsGetPeriodWeek": __Type558;
    "AppReportsGetPeriodYear": __Type557;
    "AppReportsGetRecordAggregation": {
      "type"?: "COUNT";
    };
    "AppReportsGetReport": {
      "periodicReport"?: ({
        "period"?: (
          components["schemas"]["AppReportsGetPeriodYear"]
          | components["schemas"]["AppReportsGetPeriodQuarter"]
          | components["schemas"]["AppReportsGetPeriodMonth"]
          | components["schemas"]["AppReportsGetPeriodWeek"]
          | components["schemas"]["AppReportsGetPeriodDay"]
          | components["schemas"]["AppReportsGetPeriodHour"]
        ) & (Record<string, unknown>);
        "active"?: boolean;
      }) | null;
      "chartType"?: (
        "PIE"
        | "LINE"
        | "SPLINE"
        | "TABLE"
        | "PIVOT_TABLE"
        | "BAR"
        | "COLUMN"
        | "AREA"
        | "SPLINE_AREA"
      );
      "name"?: string;
      "index"?: number;
      "groups"?: Array<(
        components["schemas"]["AppReportsGetGroup"]
        | components["schemas"]["AppReportsGetGroupDateTime"]
        | components["schemas"]["AppReportsGetGroupDate"]
        | components["schemas"]["AppReportsGetGroupTime"]
      ) & (Record<string, unknown>)>;
      "id"?: number;
      "filterCond"?: string;
      "aggregations"?: Array<(components["schemas"]["AppReportsGetRecordAggregation"] | components["schemas"]["AppReportsGetFieldAggregation"]) & (Record<string, unknown>)>;
      "sorts"?: Array<components["schemas"]["AppReportsGetSort"]>;
    };
    "AppReportsGetReportWithChartMode": {
      "periodicReport"?: ({
        "period"?: (
          components["schemas"]["AppReportsGetPeriodYear"]
          | components["schemas"]["AppReportsGetPeriodQuarter"]
          | components["schemas"]["AppReportsGetPeriodMonth"]
          | components["schemas"]["AppReportsGetPeriodWeek"]
          | components["schemas"]["AppReportsGetPeriodDay"]
          | components["schemas"]["AppReportsGetPeriodHour"]
        ) & (Record<string, unknown>);
        "active"?: boolean;
      }) | null;
      "chartType"?: (
        "PIE"
        | "LINE"
        | "SPLINE"
        | "TABLE"
        | "PIVOT_TABLE"
        | "BAR"
        | "COLUMN"
        | "AREA"
        | "SPLINE_AREA"
      );
      "name"?: string;
      "index"?: number;
      "groups"?: Array<(
        components["schemas"]["AppReportsGetGroup"]
        | components["schemas"]["AppReportsGetGroupDateTime"]
        | components["schemas"]["AppReportsGetGroupDate"]
        | components["schemas"]["AppReportsGetGroupTime"]
      ) & (Record<string, unknown>)>;
      "id"?: number;
      "chartMode"?: "NORMAL" | "STACKED" | "PERCENTAGE";
      "filterCond"?: string;
      "aggregations"?: Array<(components["schemas"]["AppReportsGetRecordAggregation"] | components["schemas"]["AppReportsGetFieldAggregation"]) & (Record<string, unknown>)>;
      "sorts"?: Array<components["schemas"]["AppReportsGetSort"]>;
    };
    "AppReportsGetSort": __Type556;
    "AppSettingsGetIconFileForm": __Type555;
    "AppSettingsGetIconPresetForm": __Type554;
    "AppSettingsGetNumberPrecision": __Type553;
    "AppSettingsGetTitleField": __Type552;
    "AppsGetAppWithSpaceIdForm": {
      "threadId"?: (string) | null;
      "spaceId"?: (string) | null;
      "createdAt"?: string;
      "creator"?: __Type46;
      "code"?: string;
      "modifiedAt"?: string;
      "appId"?: string;
      "modifier"?: __Type46;
      "name"?: string;
      "description"?: string;
    };
    "AppsStatisticsGetAppForm": {
      "fieldCount"?: number;
      "creator"?: __Type46;
      "customized"?: boolean;
      "modifiedAt"?: string;
      "recordCount"?: number;
      "modifier"?: __Type46;
      "apiTokenCount"?: number;
      "space"?: {
        "name"?: string;
        "id"?: number;
      };
      "recordUpdatedAt"?: string;
      "createdAt"?: string;
      "webhookCount"?: number;
      "dailyRequestCount"?: number;
      "appGroup"?: string;
      "storageUsage"?: number;
      "name"?: string;
      "id"?: number;
      "status"?: "NOT_ACTIVATED" | "ACTIVATED" | "CHANGED";
    };
    "AppStatusGetActionForm": {
      "name"?: string;
      "executableUser"?: {
        "entities"?: Array<components["schemas"]["AppStatusGetExecutableUserEntityForm"]>;
      };
      "from"?: string;
      "to"?: string;
      "filterCond"?: string;
      "type"?: string;
    };
    "AppStatusGetAssigneeEntityForm": __Type551;
    "AppStatusGetExecutableUserEntityForm": __Type549;
    "AppStatusGetStateForm": {
      "instructions"?: string;
      "name"?: string;
      "index"?: number;
      "assignee"?: {
        "entities"?: Array<components["schemas"]["AppStatusGetAssigneeEntityForm"]>;
        "type"?: "ONE" | "ALL" | "ANY";
      };
    };
    "AppViewsGetBuiltinCalendarViewOutputForm": __Type548;
    "AppViewsGetBuiltinListViewOutputForm": __Type547;
    "AppViewsGetCalendarViewOutputForm": __Type546;
    "AppViewsGetCustomViewOutputForm": __Type545;
    "AppViewsGetListViewOutputForm": __Type544;
    "BulkRequestPostRecordAssigneesPutForm": {
      "app": number;
      "assignees": Array<string>;
      "id": number;
      "revision"?: number;
    };
    "BulkRequestPostRecordAssigneesPutOutputForm": {
      "revision"?: string;
    };
    "BulkRequestPostRecordBean": __Type519;
    "BulkRequestPostRecordForm": {
      "updateKey"?: components["schemas"]["BulkRequestPostUpdateKey"];
      "record"?: Record<string, components["schemas"]["RecordWritableObject"]>;
      "id"?: number;
      "revision"?: number;
    };
    "BulkRequestPostRecordPostForm": {
      "app": number;
      "record": Record<string, components["schemas"]["RecordWritableObject"]>;
    };
    "BulkRequestPostRecordPostOutputForm": __Type519;
    "BulkRequestPostRecordPutForm": {
      "app": number;
      "updateKey"?: components["schemas"]["BulkRequestPostUpdateKey"];
      "record"?: Record<string, components["schemas"]["RecordWritableObject"]>;
      "id"?: number;
      "revision"?: number;
    };
    "BulkRequestPostRecordPutOutputForm": {
      "revision"?: string;
    };
    "BulkRequestPostRecordsDeleteForm": {
      "app": number;
      "ids": Array<number>;
      "revisions"?: Array<number>;
    };
    "BulkRequestPostRecordsDeleteOutputForm": unknown;
    "BulkRequestPostRecordsPostForm": {
      "app": number;
      "records": Array<Record<string, components["schemas"]["RecordWritableObject"]>>;
    };
    "BulkRequestPostRecordsPostOutputForm": {
      "ids"?: Array<number>;
      "revisions"?: Array<number>;
    };
    "BulkRequestPostRecordsPutForm": {
      "app": number;
      "records": Array<components["schemas"]["BulkRequestPostRecordForm"]>;
      "upsert"?: boolean;
    };
    "BulkRequestPostRecordsPutOutputForm": {
      "records"?: ([components["schemas"]["BulkRequestPostRecordBean"], ...Array<components["schemas"]["BulkRequestPostRecordBean"]>] | [components["schemas"]["BulkRequestPostUpsertRecordBean"], ...Array<components["schemas"]["BulkRequestPostUpsertRecordBean"]>]);
    };
    "BulkRequestPostRecordsStatusPutForm": {
      "app": number;
      "records": Array<components["schemas"]["BulkRequestPostRecordsStatusPutFormRecord"]>;
    };
    "BulkRequestPostRecordsStatusPutFormRecord": {
      "action": string;
      "id": number;
      "assignee"?: string;
      "revision"?: number;
    };
    "BulkRequestPostRecordsStatusPutOutputForm": {
      "records"?: Array<components["schemas"]["BulkRequestPostRecordsStatusPutOutputFormRecord"]>;
    };
    "BulkRequestPostRecordsStatusPutOutputFormRecord": __Type519;
    "BulkRequestPostRecordStatusPutForm": {
      "app": number;
      "action": string;
      "id": number;
      "assignee"?: string;
      "revision"?: number;
    };
    "BulkRequestPostRecordStatusPutOutputForm": {
      "revision"?: string;
    };
    "BulkRequestPostRequestForm": {
      /**
       * The API method for the request.
       */
      "method": string;
      /**
       * The parameters to be passed onto the API of the request.
       * Contents and formats will change depending on the API.
       */
      "payload": (
        components["schemas"]["BulkRequestPostRecordPostForm"]
        | components["schemas"]["BulkRequestPostRecordPutForm"]
        | components["schemas"]["BulkRequestPostRecordStatusPutForm"]
        | components["schemas"]["BulkRequestPostRecordAssigneesPutForm"]
        | components["schemas"]["BulkRequestPostRecordsDeleteForm"]
        | components["schemas"]["BulkRequestPostRecordsPostForm"]
        | components["schemas"]["BulkRequestPostRecordsPutForm"]
        | components["schemas"]["BulkRequestPostRecordsStatusPutForm"]
      ) & (Record<string, unknown>);
      /**
       * The path of the API for the request.
       */
      "api": string;
    };
    "BulkRequestPostUpdateKey": {
      "field": string;
      "value": string;
    };
    "BulkRequestPostUpsertRecordBean": __Type520;
    /**
     * Calculated
     */
    "CalcSimpleValue": {
      "type": "CALC";
      "value"?: string;
    };
    /**
     * Categories
     */
    "CategorySimpleValue": {
      "type": "CATEGORY";
      "value"?: Array<string>;
    };
    /**
     * Check box
     */
    "CheckBoxSimpleValue": {
      "type": "CHECK_BOX";
      "value": Array<string>;
    };
    /**
     * Created datetime
     */
    "CreatedTimeSimpleValue": {
      "type": "CREATED_TIME";
      "value": string;
    };
    /**
     * Created by
     */
    "CreatorSimpleValue": {
      "type": "CREATOR";
      "value": components["schemas"]["UserEntitySimpleValue"];
    };
    /**
     * Date
     */
    "DateSimpleValue": {
      "type": "DATE";
      "value"?: (string) | null;
    };
    /**
     * Date and time
     */
    "DatetimeSimpleValue": {
      "type": "DATETIME";
      "value"?: (string) | null;
    };
    /**
     * Number
     */
    "DecimalSimpleValue": {
      "type": "NUMBER";
      "value"?: string;
    };
    /**
     * Rich text
     */
    "EditorSimpleValue": {
      "type": "RICH_TEXT";
      "value"?: string;
    };
    "FieldAclGetEntityRight": __Type543;
    "FieldAclGetRight": {
      "code"?: string;
      "entities"?: Array<components["schemas"]["FieldAclGetEntityRight"]>;
    };
    "FieldAclPutFieldRightEntity": __Type542;
    "FieldAclPutRight": {
      /**
       * The field code of the field to set permissions around.
       */
      "code": string;
      /**
       * An array listing the entities the permissions are granted to. List in order of priority.
       * The `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.
       */
      "entities": Array<components["schemas"]["FieldAclPutFieldRightEntity"]>;
    };
    /**
     * Attachment
     */
    "FileSimpleValue": {
      "type": "FILE";
      "value": Array<components["schemas"]["SingleFileSimpleValue"]>;
    };
    "FormGetBultinProperties": __Type540;
    "FormGetCalcSimpleProperties": __Type539;
    "FormGetDateSimpleProperties": __Type538;
    "FormGetDatetimeSimpleProperties": __Type538;
    "FormGetDecimalSimpleProperties": __Type537;
    "FormGetEditorSimpleProperties": __Type532;
    "FormGetFileSimpleProperties": __Type525;
    "FormGetGroupSelectSimpleProperties": __Type525;
    "FormGetLabelProperties": __Type536;
    "FormGetLayoutProperties": __Type535;
    "FormGetLinkSimpleProperties": __Type534;
    "FormGetLookupSimpleProperties": __Type533;
    "FormGetMultipleLineTextSimpleProperties": __Type532;
    "FormGetMultipleSelectSimpleProperties": __Type531;
    "FormGetOrganizationSelectSimpleProperties": __Type525;
    "FormGetReferenceTableLayoutProperties": __Type530;
    "FormGetSingleLineTextSimpleProperties": __Type529;
    "FormGetSingleSelectSimpleProperties": __Type528;
    "FormGetSpacerProperties": __Type527;
    "FormGetSubTableLayoutProperties": {
      "noLabel"?: boolean;
      "code"?: string;
      "label"?: string;
      "fields"?: __Container1;
      "type"?: (
        "LABEL"
        | "SPACER"
        | "HR"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "NUMBER"
        | "CALC"
        | "RICH_TEXT"
        | "FILE"
        | "UPDATED_TIME"
        | "MODIFIER"
        | "CHECK_BOX"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "RECORD_NUMBER"
        | "RADIO_BUTTON"
        | "SINGLE_LINE_TEXT"
        | "DROP_DOWN"
        | "SUBTABLE"
        | "TIME"
        | "USER_SELECT"
        | "ORGANIZATION_SELECT"
        | "GROUP_SELECT"
        | "REFERENCE_TABLE"
        | "LINK"
      );
    };
    "FormGetTimeSimpleProperties": __Type526;
    "FormGetUserSelectSimpleProperties": __Type525;
    "GroupEntitySimpleValue": __Type515;
    /**
     * Group Selection
     */
    "GroupSelectSimpleValue": {
      "type": "GROUP_SELECT";
      "value": Array<components["schemas"]["GroupEntitySimpleValue"]>;
    };
    "GuestsPostGuestUserForm": {
      /**
       * The Department name to display on the Guest User's profile.
       * The maximum limit is 100 characters.
       */
      "division"?: string;
      /**
       * The Skype Name of the Guest user.
       * The maximum limit is 256 characters.
       */
      "callto"?: string;
      /**
       * The profile image of the Guest user.
       * Specify a fileKey of an uploaded file. fileKeys can be found from the response of the Upload File API. For more information, refer to the following article:
       * [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)
       * If ignored, a default image will be set.
       */
      "image"?: string;
      /**
       * The log in password of the Guest user.
       */
      "password": string;
      /**
       * The email address (log in name) of the Guest user.
       */
      "code": string;
      /**
       * The Phone number to display on the Guest User's profile.
       * The maximum limit is 100 characters.
       */
      "phone"?: string;
      /**
       * The timezone of the Guest user.
       */
      "timezone": string;
      /**
       * The display name of the user.
       * Must be between 1 - 128 characters.
       */
      "name": string;
      /**
       * The Phonetic Surname settings of the Guest User. The maximum limit is 64 characters.
       */
      "surNameReading"?: string;
      /**
       * The Company name to display on the Guest User's profile.
       * The maximum limit is 100 characters.
       */
      "company"?: string;
      "locale"?: string;
      /**
       * The Phonetic Given Name settings of the Guest User. The maximum limit is 64 characters.
       */
      "givenNameReading"?: string;
    };
    /**
     * Common error response of the Kintone REST API (shared body across all APIs).
     */
    "KintoneError": {
      /**
       * Error ID. Provide this when contacting support.
       */
      "id": string;
      /**
       * A code that represents the type of error (e.g. CB_IJ01, GAIA_IL26).
       */
      "code": string;
      /**
       * Error message. The output language depends on the display-language setting of the user who executed the API.
       */
      "message": string;
    };
    /**
     * Link
     */
    "LinkSimpleValue": {
      "type": "LINK";
      "value"?: string;
    };
    /**
     * Updated datetime
     */
    "ModifiedAtSimpleValue": {
      "type": "UPDATED_TIME";
      "value"?: string;
    };
    /**
     * Updated by
     */
    "ModifierSimpleValue": {
      "type": "MODIFIER";
      "value": __Type515;
    };
    /**
     * Text area
     */
    "MultipleLineTextSimpleValue": {
      "type": "MULTI_LINE_TEXT";
      "value"?: string;
    };
    /**
     * Multi-choice
     */
    "MultipleSelectSimpleValue": {
      "type": "MULTI_SELECT";
      "value": Array<string>;
    };
    "OrganizationEntitySimpleValue": __Type515;
    /**
     * Department Selection
     */
    "OrganizationSelectSimpleValue": {
      "type": "ORGANIZATION_SELECT";
      "value": Array<components["schemas"]["OrganizationEntitySimpleValue"]>;
    };
    "PluginAppsGetAppDto": {
      "name"?: string;
      "id"?: string;
    };
    "PluginsGetPluginDto": {
      "isMarketPlugin"?: boolean;
      "name"?: string;
      "description"?: string;
      "id"?: string;
      "version"?: string;
    };
    "PluginsRequiredGetPluginDto": {
      "isMarketPlugin"?: boolean;
      "name"?: string;
      "id"?: string;
    };
    "PreviewAppAclGetRight": {
      "recordImportable"?: boolean;
      "appEditable"?: boolean;
      "recordExportable"?: boolean;
      "recordAddable"?: boolean;
      "recordViewable"?: boolean;
      "recordEditable"?: boolean;
      "includeSubs"?: boolean;
      "recordDeletable"?: boolean;
      "entity"?: {
        "code"?: (string) | null;
        "type"?: "USER" | "ORGANIZATION" | "GROUP" | "CREATOR";
      };
    };
    "PreviewAppAclPutRight": {
      /**
       * The file import permission of the entity.
       * The record add permissions must also be enabled to set this value as `true`.
       * - `true`: Files will be importable
       * - `false`: Files will not be importable
       * If ignored, this value is false.
       */
      "recordImportable"?: boolean;
      /**
       * The App management permission of the entity.
       * - The App's settings will be accessible.
       * - The App's settings will not be accessible.
       * If ignored, this value is false.
       */
      "appEditable"?: boolean;
      /**
       * The file export permission of the entity.
       * - `true`: Files will be exportable
       * - `false`: Files will not be exportable
       * If ignored, this value is false.
       */
      "recordExportable"?: boolean;
      /**
       * The record add permission of the entity
       * - `true`: Records can be added.
       * - `false`: Records cannot be added.
       * If ignored, this value is false.
       */
      "recordAddable"?: boolean;
      /**
       * The record view permission of the entity.
       * - `true`: Records will be viewable.
       * - `false`: Records will not be viewable.
       * If ignored, this value is false.
       */
      "recordViewable"?: boolean;
      /**
       * The record edit permission of the entity.
       * The record view permissions must also be enabled to set this value as `true`.
       * - `true`: Records will be editable.
       * - `false`: Records will not be editable.
       * If ignored, this value is false.
       */
      "recordEditable"?: boolean;
      /**
       * The record delete permission of the entity.
       * The record view permissions must also be enabled to set this value as `true`.
       * - `true`: Records will be deletable.
       * - `false`: Records will not be deletable.
       * If ignored, this value is false.
       */
      "recordDeletable"?: boolean;
      /**
       * The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.
       * - `true`: Permissions will be inherited.
       * - `false`: Permissions will not be inherited.
       * If ignored, this value is false.
       */
      "includeSubs"?: boolean;
      /**
       * An object containing data of the entity the permission is granted to.
       */
      "entity": {
        /**
         * The code of the entity the permission is granted to.
         * To specify guest space users, add the string "guest/" before the guest's log in name.
         * If the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.
         * If "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.
         */
        "code"?: string;
        /**
         * The type of the entity the permission will be granted to.
         * - **USER**: User
         * - **GROUP**: Group
         * - **ORGANIZATION**: Department
         * - **CREATOR**: The creator of the App
         */
        "type": "USER" | "ORGANIZATION" | "GROUP" | "CREATOR";
      };
    };
    "PreviewAppActionsGetAction": {
      "mappings"?: Array<(components["schemas"]["PreviewAppActionsGetUrlMapping"] | components["schemas"]["PreviewAppActionsGetFieldMapping"]) & (Record<string, unknown>)>;
      "entities"?: Array<components["schemas"]["PreviewAppActionsGetEntity"]>;
      "name"?: string;
      "index"?: number;
      "id"?: number;
      "filterCond"?: string;
      "destApp"?: __Type587;
    };
    "PreviewAppActionsGetEntity": {
      "code"?: string;
      "type"?: "USER" | "GROUP" | "ORGANIZATION";
    };
    "PreviewAppActionsGetFieldMapping": {
      "destField"?: string;
      "srcType"?: "FIELD";
      "srcField"?: string;
    };
    "PreviewAppActionsGetUrlMapping": {
      "destField"?: string;
      "srcType"?: "RECORD_URL";
    };
    /**
     * An object listing `Action` information of 1 `Action`.
     * If _actionname_ is equal to the name of an existing `Action`, the `Action` will be updated with the values in the object.
     * If _actionname_ is not equal to a name of an existing `Action`, a new `Action` will be created with the values in the object.
     * Any existing `Action` that is not set for this parameter will be deleted.
     */
    "PreviewAppActionsPutAction": {
      /**
       * An array of objects containing the **Field Mappings** options.
       * If the array is empty, the `Action` will not have **Field Mappings** options set.
       * Required when specifying the `actions.{actionname}.destApp` parameter, or creating a new `Action`.
       */
      "mappings"?: Array<(components["schemas"]["PreviewAppActionsPutFieldMapping"] | components["schemas"]["PreviewAppActionsPutUrlMapping"]) & (Record<string, unknown>)>;
      /**
       * An array of objects containing the entities the `Action` is granted to.
       * This reflects the **Available To** options.
       * If the array is empty, the `Action` will not be available to any users/departments/groups.
       * Required when creating a new `Action`.
       */
      "entities"?: Array<components["schemas"]["PreviewAppActionsPutEntity"]>;
      /**
       * The name of the `Action`.
       * 1 to 32 characters can be specified.
       * When creating a new `Action`, the request will fail if this parameter's value is not the same as `actions.{actionname}`.
       * Required when updating an existing `Action`, or creating a new `Action`.
       */
      "name"?: string;
      /**
       * The order of the `Actions`.
       * The `Action` is sorted in ascending order, starting from 0.
       * The request will fail if there are duplicate values.
       * Required when updating an existing `Action`, or creating a new `Action`.
       */
      "index": number;
      /**
       * The query string that App Action can be used.
       * If ignored, the condition will not be changed.
       * If an empty string is specified when creating or updating the `Action`, the condition will be set as `All records`.
       * For more information on query string, refer to the following article:
       * [Query string](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * There are restrictions on the conditions that can be specified:
       * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
       */
      "filterCond"?: string;
      /**
       * An object containing the Target option that specifies the destination App where data is to be copied.
       * Required when creating a new `Action`.
       */
      "destApp"?: {
        /**
         * The App ID of the copy destination App.
         * Required if the `actions.{actionname}.destApp.code` is not specified.
         */
        "app"?: number;
        /**
         * The App Code of the copy destination App.
         * Required if the `actions.{actionname}.destApp.app` is not specified.
         * If both `actions.{actionname}.destApp.app` and `actions.{actionname}.destApp.code` are specified, code takes precedence.
         */
        "code"?: string;
      };
    };
    "PreviewAppActionsPutActionResult": {
      "id"?: number;
    };
    "PreviewAppActionsPutEntity": {
      /**
       * The code of the entity the `Action` is granted to.
       * For guest users, add `guest/` before the login name.
       * Required when specifying the `actions.{actionname}.entities` parameter.
       */
      "code": string;
      /**
       * The type of the entity the `Action` is granted to.
       * - `USER`: User
       * - `GROUP`: Group
       * - `ORGANIZATION`: Department
       * For Apps in a guest space, specifying a Department will result in an error.
       * Required when specifying the `actions.{actionname}.entities` parameter.
       */
      "type": "USER" | "GROUP" | "ORGANIZATION";
    };
    "PreviewAppActionsPutFieldMapping": {
      /**
       * The field code of the field specified in the **Field Mappings** options as the destination.
       * Required when specifying the `actions.{actionname}.mappings` parameter.
       */
      "destField": string;
      /**
       * The type of source data that is to be copied.
       * - `FIELD`: Data stored in the source App's field
       * - `RECORD_URL`: The Record's permalink
       * Required when specifying the `actions.{actionname}.mappings` parameter.
       */
      "srcType": "FIELD";
      /**
       * The field code of the field specified in the **Field Mappings** options as the source.
       * Required when the `actions.{actionname}.mappings[].srcType` is set to `FIELD`.
       */
      "srcField": string;
    };
    "PreviewAppActionsPutUrlMapping": {
      /**
       * The field code of the field specified in the **Field Mappings** options as the destination.
       * Required when specifying the `actions.{actionname}.mappings` parameter.
       */
      "destField": string;
      /**
       * The type of source data that is to be copied.
       * - `FIELD`: Data stored in the source App's field
       * - `RECORD_URL`: The Record's permalink
       * Required when specifying the `actions.{actionname}.mappings` parameter.
       */
      "srcType": "RECORD_URL";
    };
    "PreviewAppCustomizeGetFileContentForm": {
      "file": __Type518;
      "type": "URL" | "FILE";
    };
    "PreviewAppCustomizeGetUrlContentForm": {
      "type": "URL" | "FILE";
      "url": string;
    };
    "PreviewAppCustomizePutFileContentForm": {
      /**
       * An Object containing data of CSS file uploads.
       * Specify, if `FILE` is selected for `desktop.css[].type` . Along with `desktop.css[].url`, up to 30 may be specified.
       */
      "file": {
        "size"?: string;
        "name"?: string;
        /**
         * The fileKey of the CSS file.
         * To attach a file, specify the fileKey that is responded when using the following API:
         * [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)
         * To keep the current CSS files that are attached to the App, specify the fileKeys that are responded when using the following API:
         * [Get Customization](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-customization/)
         */
        "fileKey": string;
        "contentType"?: string;
      };
      /**
       * The endpoint type of the CSS file:
       * - `URL`: the CSS file is specified with a URL.
       * - `FILE`: the CSS file is uploaded to the App.
       */
      "type": "URL" | "FILE";
    };
    "PreviewAppCustomizePutUrlContentForm": {
      /**
       * The endpoint type of the CSS file:
       * - `URL`: the CSS file is specified with a URL.
       * - `FILE`: the CSS file is uploaded to the App.
       */
      "type": "URL" | "FILE";
      /**
       * The URL of the CSS file.
       * Specify, if `URL` is selected for `desktop.css[].type` . Along with `desktop.css[].file`, up to 30 may be specified.
       */
      "url": string;
    };
    "PreviewAppDeployGetAppForm": {
      "app"?: number;
      "status"?: "PROCESSING" | "SUCCESS" | "FAIL" | "CANCEL";
    };
    "PreviewAppDeployPostAppForm": {
      /**
       * The App ID.
       */
      "app": number;
      /**
       * Specify the revision number of the settings that will be deployed.
       * The request will fail if the revision number is not the latest revision.
       * The revision will not be checked if this parameter is ignored, or -1 is specified.
       */
      "revision"?: number;
    };
    "PreviewAppFormFieldsGetCalcFieldForm": {
      "noLabel"?: boolean;
      "unit"?: string;
      "expression"?: string;
      "code"?: string;
      "format"?: "NUMBER" | "NUMBER_DIGIT" | "DATETIME" | "DATE" | "TIME" | "HOUR_MINUTE" | "DAY_HOUR_MINUTE";
      "unitPosition"?: "BEFORE" | "AFTER";
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "displayScale"?: number;
      "hideExpression"?: boolean;
      "required"?: boolean;
    };
    "PreviewAppFormFieldsGetCategoryFieldForm": __Type596;
    "PreviewAppFormFieldsGetDateFieldForm": __Type607;
    "PreviewAppFormFieldsGetDatetimeFieldForm": __Type607;
    "PreviewAppFormFieldsGetDecimalFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "maxValue"?: number;
      "defaultValue"?: string;
      "unitPosition"?: "BEFORE" | "AFTER";
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
      "minValue"?: number;
      "unit"?: string;
      "unique"?: boolean;
      "displayScale"?: number;
      "digit"?: boolean;
    };
    "PreviewAppFormFieldsGetEditorFieldForm": __Type602;
    "PreviewAppFormFieldsGetEntityForm": __Type606;
    "PreviewAppFormFieldsGetFieldMappingForm": __Type598;
    "PreviewAppFormFieldsGetFileFieldForm": __Type605;
    "PreviewAppFormFieldsGetGroupFieldForm": __Type604;
    "PreviewAppFormFieldsGetGroupSelectFieldForm": __Type594;
    "PreviewAppFormFieldsGetLinkFieldForm": __Type603;
    "PreviewAppFormFieldsGetLookupFieldForm": {
      "noLabel"?: boolean;
      "lookup"?: ({
        "lookupPickerFields"?: Array<string>;
        "relatedKeyField"?: string;
        "relatedApp"?: __Type587;
        "fieldMappings"?: Array<components["schemas"]["PreviewAppFormFieldsGetFieldMappingForm"]>;
        "sort"?: string;
        "filterCond"?: string;
      }) | null;
      "code"?: string;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "PreviewAppFormFieldsGetModifiedAtFieldForm": __Type600;
    "PreviewAppFormFieldsGetModifierFieldForm": __Type600;
    "PreviewAppFormFieldsGetMultipleCheckFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: Array<string>;
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsGetOptionForm"]>;
      "label"?: string;
      "align"?: "HORIZONTAL" | "VERTICAL";
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "PreviewAppFormFieldsGetMultipleLineTextFieldForm": __Type602;
    "PreviewAppFormFieldsGetMultipleSelectFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: Array<string>;
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsGetOptionForm"]>;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "PreviewAppFormFieldsGetOptionForm": __Type601;
    "PreviewAppFormFieldsGetOrganizationSelectFieldForm": __Type594;
    "PreviewAppFormFieldsGetRecordIdFieldForm": __Type600;
    "PreviewAppFormFieldsGetReferenceTableFieldForm": __Type599;
    "PreviewAppFormFieldsGetSingleCheckFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: string;
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsGetOptionForm"]>;
      "label"?: string;
      "align"?: "HORIZONTAL" | "VERTICAL";
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "PreviewAppFormFieldsGetSingleLineTextFieldForm": __Type597;
    "PreviewAppFormFieldsGetSingleSelectFieldForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "defaultValue"?: string;
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsGetOptionForm"]>;
      "label"?: string;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      "required"?: boolean;
    };
    "PreviewAppFormFieldsGetStatusAssigneeFieldForm": __Type596;
    "PreviewAppFormFieldsGetStatusFieldForm": __Type596;
    "PreviewAppFormFieldsGetTableForm": {
      "noLabel"?: boolean;
      "code"?: string;
      "label"?: string;
      "fields"?: __Container2;
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
    };
    "PreviewAppFormFieldsGetTimeFieldForm": __Type595;
    "PreviewAppFormFieldsGetUserSelectFieldForm": __Type594;
    "PreviewAppFormFieldsPostCalcFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The Currency settings of the field.
       */
      "unit"?: string;
      /**
       * The formula expression used in the field.
       * Required in the Calculated field.
       */
      "expression"?: string;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The display format for fields with calculations:
       * - `NUMBER`: Number (e.g.: 1000)
       * - `NUMBER_DIGIT`: Number with thousands separator (e.g.: 1,000)
       * - `DATETIME`: Date & time (e.g.: Aug 06, 2012 2:03 PM)
       * - `DATE`: Date (e.g.: Aug 06, 2012)
       * - `TIME`: Time (e.g.: 2:03 PM)
       * - `HOUR_MINUTE`: Hours & minutes (e.g.: 29 hours 47 minutes)
       * - `DAY_HOUR_MINUTE`: Days & hours & minutes (e.g.: 1 day 5 hours 47 minutes)
       * If ignored, `NUMBER` will be set.
       */
      "format"?: "NUMBER" | "NUMBER_DIGIT" | "DATETIME" | "DATE" | "TIME" | "HOUR_MINUTE" | "DAY_HOUR_MINUTE";
      /**
       * The display position of the Currency.
       * - `BEFORE`: The currency will be displayed before the field value.
       * - `AFTER`: The currency will be displayed after the field value.
       * If ignored, `BEFORE` will be set.
       */
      "unitPosition"?: "BEFORE" | "AFTER";
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The number of decimal places to display for the field.
       */
      "displayScale"?: number;
      /**
       * The **Hide formula** settings for the field.
       * - `true`: The formula will be hidden.
       * - `false`: The formula will be displayed.
       * If ignored, `false` will be set.
       */
      "hideExpression"?: boolean;
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPostCategoryFieldForm": __Type590;
    "PreviewAppFormFieldsPostDateFieldForm": __Type593;
    "PreviewAppFormFieldsPostDatetimeFieldForm": __Type593;
    "PreviewAppFormFieldsPostDecimalFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The maximum number of characters for the field.
       */
      "maxValue"?: number;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it is also specified.
       * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
       */
      "defaultValue"?: string;
      /**
       * The display position of the Currency.
       * - `BEFORE`: The currency will be displayed before the field value.
       * - `AFTER`: The currency will be displayed after the field value.
       * If ignored, `BEFORE` will be set.
       */
      "unitPosition"?: "BEFORE" | "AFTER";
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
      /**
       * The minimum number of characters for the field.
       */
      "minValue"?: number;
      /**
       * The Currency settings of the field.
       */
      "unit"?: string;
      /**
       * The **Prohibit duplicate values** option.
       * - `true`: Duplicate values will be prohibited.
       * - `false`: Duplicate values will not be prohibited.
       * If ignored, `false` will be set.
       */
      "unique"?: boolean;
      /**
       * The number of decimal places to display for the field.
       */
      "displayScale"?: number;
      /**
       * The **Use thousands separators** option.
       * - `true`: Thousands separators will be displayed for the number.
       * - `false`: Thousands separators will not be displayed for the number.
       * If ignored, `false` will be set.
       */
      "digit"?: boolean;
    };
    "PreviewAppFormFieldsPostEditorFieldForm": __Type592;
    "PreviewAppFormFieldsPostEntityForm": {
      /**
       * The code for the default value of User selection, Group selection, or Department selection field.
       * Required if setting the `defaultValue` parameter.
       * - For User selection field, one of the following values can be specified:
       * - User code (log-in name)
       * - Group code
       * - Department code
       * - Function name `LOGINUSER()`
       * Departments cannot be specified for Apps in Guest spaces.
       * - For Group selection field, a Group code can be specified.
       * - For Department selection field, one of the following values can be specified:
       * - Department code
       * - Function name `PRIMARY_ORGANIZATION()`
       * Deleted or inactive User/Group/Department cannot be specified.
       */
      "code": string;
      /**
       * The type of the default value of the User selection, Group selection, or Department selection field.
       * Required if setting the `defaultValue` parameter.
       * - `USER`: User
       * - `GROUP`: Group
       * - `ORGANIZATION`: Department
       * - `FUNCTION`: Function
       */
      "type": "USER" | "ORGANIZATION" | "GROUP" | "FUNCTION";
    };
    "PreviewAppFormFieldsPostFieldMappingForm": {
      /**
       * The field code of the field set for the mapping source.
       * Required if setting the `lookup.fieldMappings[]` parameter.
       */
      "relatedField"?: string;
      /**
       * The field code of the field set for the mapping endpoint.
       * Required if setting the `lookup.fieldMappings[]` parameter.
       */
      "field"?: string;
    };
    "PreviewAppFormFieldsPostFileFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The size of the image thumbnail in pixels.
       * Specify one of the following:
       * - `50`
       * - `150`
       * - `250`
       * - `500`
       */
      "thumbnailSize"?: number;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPostGroupFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Show fields in this group** option.
       * - `true`: The Group field will be displayed open by default.
       * - `false`: The Group field will be displayed closed by default.
       * If ignored, `false` will be set.
       */
      "openGroup"?: boolean;
    };
    "PreviewAppFormFieldsPostGroupSelectFieldForm": __Type589;
    "PreviewAppFormFieldsPostLinkFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The Link type settings for the field.
       * Required in the Link field.
       * - `WEB`: URL
       * - `CALL`: Telephone number
       * - `MAIL`: E-mail address
       */
      "protocol"?: "WEB" | "CALL" | "MAIL";
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it is also specified.
       * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
       */
      "defaultValue"?: string;
      /**
       * The minimum number of digits for the field.
       */
      "minLength"?: number;
      /**
       * The **Prohibit duplicate values** option.
       * - `true`: Duplicate values will be prohibited.
       * - `false`: Duplicate values will not be prohibited.
       * If ignored, `false` will be set.
       */
      "unique"?: boolean;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The maximum number of digits for the field.
       */
      "maxLength"?: number;
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPostLookupFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * An object containing the settings of the **Lookup** field.
       * Required if adding a Lookup field.
       */
      "lookup"?: {
        /**
         * A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.
         */
        "lookupPickerFields"?: Array<string>;
        /**
         * The field code of the **Lookup** field.
         * Required if setting the `lookup` parameter.
         */
        "relatedKeyField"?: string;
        /**
         * An object containing the settings of the related App of the **Lookup** field.
         * Required if setting the `lookup` parameter.
         */
        "relatedApp"?: {
          /**
           * The App ID of the related App of the **Lookup** field.
           * Either this parameter or the `lookup.relatedApp.code` parameter is required if setting the `lookup` parameter. If both parameters are set, the `lookup.relatedApp.code` parameter takes priority.
           */
          "app"?: number;
          /**
           * The App Code of the related App of the **Lookup** field. Either this parameter or the `lookup.relatedApp.app` parameter is required if setting the `lookup` parameter. If both parameters are set, this parameter takes priority.
           */
          "code"?: string;
        };
        /**
         * A list of data set for the **Field Mappings** setting.
         */
        "fieldMappings"?: Array<components["schemas"]["PreviewAppFormFieldsPostFieldMappingForm"]>;
        /**
         * The default sort order for the **Filter** setting.
         * Specify in query format. For more data on query formats refer to the following document:
         * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
         */
        "sort"?: string;
        /**
         * The default filter query for the **Filter** setting.
         * Specify in query format. For more data on query formats refer to the following document:
         * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
         * There are restrictions on the conditions that can be specified:
         * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
         * [Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)
         */
        "filterCond"?: string;
      };
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPostModifiedAtFieldForm": __Type591;
    "PreviewAppFormFieldsPostModifierFieldForm": __Type591;
    "PreviewAppFormFieldsPostMultipleCheckFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it is also specified.
       * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
       */
      "defaultValue"?: Array<string>;
      /**
       * An object including data of the field's options.
       * Required for fields that allow selections, such as Radio button.
       */
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsPostOptionForm"]>;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The layout of the options.
       * - `HORIZONTAL`: The options will be listed horizontally.
       * - `VERTICAL`: The options will be listed vertically.
       * If ignored, `HORIZONTAL` will be set.
       */
      "align"?: "HORIZONTAL" | "VERTICAL";
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPostMultipleLineTextFieldForm": __Type592;
    "PreviewAppFormFieldsPostMultipleSelectFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it is also specified.
       * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
       */
      "defaultValue"?: Array<string>;
      /**
       * An object including data of the field's options.
       * Required for fields that allow selections, such as Radio button.
       */
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsPostOptionForm"]>;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    /**
     * An object with data of the settings of the options.
     * Specify the current option names for this parameter. Options that are not specified will be deleted.
     * Required if setting the `properties.{fieldcode}.options` parameter.
     * If a new option is specified for this parameter, it will be treated as a new option.
     */
    "PreviewAppFormFieldsPostOptionForm": {
      /**
       * The display order (ascending) of the option, when listed with the other options.
       * Required if setting the `properties.{fieldcode}.options` parameter.
       */
      "index": number;
      /**
       * The display name of the option.
       * Specify the same value as `{optionname}`.
       * Required if setting the `properties.{fieldcode}.options` parameter.
       */
      "label"?: string;
    };
    "PreviewAppFormFieldsPostOrganizationSelectFieldForm": __Type589;
    "PreviewAppFormFieldsPostRecordIdFieldForm": __Type591;
    "PreviewAppFormFieldsPostReferenceTableFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * An object containing the settings of the Related Records field.
       * Required when adding a Related Records field.
       */
      "referenceTable"?: {
        /**
         * An object containing data of the **Fetch Criteria** setting.
         * Required if setting the `referenceTable` parameter.
         */
        "condition"?: {
          /**
           * The field code of the field selected for **Field in datasource app**.
           * Required if setting the `referenceTable` parameter.
           */
          "relatedField"?: string;
          /**
           * The field code of the field selected for **Field in this app**.
           * Required if setting the `referenceTable` parameter.
           */
          "field"?: string;
        };
        /**
         * The **Max Records to Display at a Time** setting.
         * Specify one of the following:
         * - `1`
         * - `3`
         * - `5`
         * - `10`
         * - `20`
         * - `30`
         * - `40`
         * - `50`
         * If ignored, `5` will be set.
         */
        "size"?: number;
        /**
         * An object containing data of the **Datasource App** setting.
         * If this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.
         * Required if setting the `referenceTable` parameter.
         */
        "relatedApp"?: {
          /**
           * The App ID of the **Datasource App**.
           * If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.
           * If both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.
           */
          "app"?: number;
          /**
           * The App Code of the **Datasource App**.
           * If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.
           * If both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.
           */
          "code"?: string;
        };
        /**
         * The **Display Order** setting, in a query format.
         * For more data on query formats refer to the following document:
         * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
         */
        "sort"?: string;
        /**
         * The **Filter** setting, in a query format.
         * For more data on query formats refer to the following document:
         * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
         * There are restrictions on the conditions that can be specified:
         * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
         * [Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)
         */
        "filterCond"?: string;
        /**
         * A list of field codes of fields specified in the **Datasource App Fields to Display** setting.
         * Required if setting the `referenceTable` parameter.
         */
        "displayFields"?: Array<string>;
      };
    };
    "PreviewAppFormFieldsPostSingleCheckFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it is also specified.
       * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
       */
      "defaultValue"?: string;
      /**
       * An object including data of the field's options.
       * Required for fields that allow selections, such as Radio button.
       */
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsPostOptionForm"]>;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The layout of the options.
       * - `HORIZONTAL`: The options will be listed horizontally.
       * - `VERTICAL`: The options will be listed vertically.
       * If ignored, `HORIZONTAL` will be set.
       */
      "align"?: "HORIZONTAL" | "VERTICAL";
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPostSingleLineTextFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The formula expression used in the field.
       * Required in the Calculated field.
       */
      "expression"?: string;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it is also specified.
       * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
       */
      "defaultValue"?: string;
      /**
       * The minimum number of digits for the field.
       */
      "minLength"?: number;
      /**
       * The **Prohibit duplicate values** option.
       * - `true`: Duplicate values will be prohibited.
       * - `false`: Duplicate values will not be prohibited.
       * If ignored, `false` will be set.
       */
      "unique"?: boolean;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The maximum number of digits for the field.
       */
      "maxLength"?: number;
      /**
       * The **Hide formula** settings for the field.
       * - `true`: The formula will be hidden.
       * - `false`: The formula will be displayed.
       * If ignored, `false` will be set.
       */
      "hideExpression"?: boolean;
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPostSingleSelectFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it is also specified.
       * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
       */
      "defaultValue"?: string;
      /**
       * An object including data of the field's options.
       * Required for fields that allow selections, such as Radio button.
       */
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsPostOptionForm"]>;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPostStatusAssigneeFieldForm": __Type590;
    "PreviewAppFormFieldsPostStatusFieldForm": __Type590;
    "PreviewAppFormFieldsPostTableForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * An object containing data of fields in a table.
       * The parameters of this object are the same as the `properties` parameter.
       * Required when adding a table.
       */
      "fields"?: __Container3;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
    };
    "PreviewAppFormFieldsPostTimeFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       * If ignored, `false` will be set.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128
       * - Duplicate field codes cannot exist
       * - _ is the only symbol that can be used
       * - Numbers cannot be used to start a field code
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it is also specified.
       * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
       */
      "defaultValue"?: string;
      /**
       * The **Default to the record creation date** option.
       * - `true`: The record creation date will be used as the default value.
       * - `false`: The record creation date will not be used as the default value.
       * If ignored, `false` will be set.
       */
      "defaultNowValue"?: boolean;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       * If ignored, `false` will be set.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPostUserSelectFieldForm": __Type589;
    "PreviewAppFormFieldsPutCalcFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The Currency settings of the field.
       */
      "unit"?: string;
      /**
       * The formula expression used in the field.
       */
      "expression"?: string;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The display format for fields with calculations:
       * - `NUMBER`: Number (1000)
       * - `NUMBER_DIGIT`: Number with thousands separator (1,000)
       * - `DATETIME`: Date & time (Aug 06, 2012 2:03 PM)
       * - `DATE`: Date (Aug 06, 2012)
       * - `TIME`: Time (2:03 PM)
       * - `HOUR_MINUTE`: Hours & minutes (29 hours 47 minutes)
       * - `DAY_HOUR_MINUTE`: Days & hours & minutes (1 day 5 hours 47 minutes)
       */
      "format"?: "NUMBER" | "NUMBER_DIGIT" | "DATETIME" | "DATE" | "TIME" | "HOUR_MINUTE" | "DAY_HOUR_MINUTE";
      /**
       * The display position of the Currency.
       * - `BEFORE`: The currency will be displayed before the field value.
       * - `AFTER`: The currency will be displayed after the field value.
       */
      "unitPosition"?: "BEFORE" | "AFTER";
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The number of decimal places to display for the field.
       */
      "displayScale"?: number;
      /**
       * The **Hide formula** settings for the field.
       * - `true`: The formula will be hidden.
       * - `false`: The formula will be displayed.
       */
      "hideExpression"?: boolean;
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPutCategoryFieldForm": __Type584;
    "PreviewAppFormFieldsPutDateFieldForm": __Type588;
    "PreviewAppFormFieldsPutDatetimeFieldForm": __Type588;
    "PreviewAppFormFieldsPutDecimalFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The maximum number of characters for the field.
       */
      "maxValue"?: number;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it also specified.
       * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
       */
      "defaultValue"?: string;
      /**
       * The display position of the Currency.
       * - `BEFORE`: The currency will be displayed before the field value.
       * - `AFTER`: The currency will be displayed after the field value.
       */
      "unitPosition"?: "BEFORE" | "AFTER";
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
      /**
       * The minimum number of characters for the field.
       */
      "minValue"?: number;
      /**
       * The Currency settings of the field.
       */
      "unit"?: string;
      /**
       * The **Prohibit duplicate values** option.
       * - `true`: Duplicate values will be prohibited.
       * - `false`: Duplicate values will not be prohibited.
       */
      "unique"?: boolean;
      /**
       * The number of decimal places to display for the field.
       */
      "displayScale"?: number;
      /**
       * The **Use thousands separators** option.
       * - `true`: Thousands separators will be displayed for the number.
       * - `false`: Thousands separators will not be displayed for the number.
       */
      "digit"?: boolean;
    };
    "PreviewAppFormFieldsPutEditorFieldForm": __Type586;
    "PreviewAppFormFieldsPutEntityForm": {
      /**
       * The code of the default value for User/Group/Department selection fields.
       * Required, if setting the `defaultValue` parameter.
       * - For User selection fields, specify one of:
       * - User login name
       * - Group code
       * - Department code
       * - Function name (`LOGINUSER()` only)
       * For Apps in Guest Spaces, only User, Group, and Function can be specified.
       * - For Group selection fields, specify the Group code.
       * - For Department selection fields, specify one of:
       * - Department code
       * - Function name (`PRIMARY_ORGANIZATION()` only)
       * Deleted or disabled Users/Groups/Departments cannot be specified.
       */
      "code": string;
      /**
       * The type of the default value for User/Group/Department selection fields.
       * Required, if setting the `defaultValue` parameter.
       * - `USER`: User
       * - `GROUP`: Group
       * - `ORGANIZATION`: Department
       * - `FUNCTION`: Function
       */
      "type": "USER" | "ORGANIZATION" | "GROUP" | "FUNCTION";
    };
    "PreviewAppFormFieldsPutFieldMappingForm": {
      /**
       * The field code of the field set for the mapping source.
       * Required, if setting the `lookup` parameter.
       */
      "relatedField"?: string;
      /**
       * The field code of the field set for the mapping endpoint. Required, if setting the `lookup` parameter.
       */
      "field"?: string;
    };
    "PreviewAppFormFieldsPutFileFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The size of the image thumbnail in pixels.
       * Specify one of the following: 50, 150, 250, 500
       */
      "thumbnailSize"?: number;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPutGroupFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Show fields in this group** option.
       * - `true`: The Group field will be displayed open by default.
       * - `false`: The Group field will be displayed closed by default.
       */
      "openGroup"?: boolean;
    };
    "PreviewAppFormFieldsPutGroupSelectFieldForm": __Type583;
    "PreviewAppFormFieldsPutLinkFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The Link type settings for the field.
       * - `WEB`: URL
       * - `CALL`: Telephone number
       * - `MAIL`: E-mail address
       */
      "protocol"?: "WEB" | "CALL" | "MAIL";
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it also specified.
       * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
       */
      "defaultValue"?: string;
      /**
       * The minimum number of digits for the field.
       */
      "minLength"?: number;
      /**
       * The **Prohibit duplicate values** option.
       * - `true`: Duplicate values will be prohibited.
       * - `false`: Duplicate values will not be prohibited.
       */
      "unique"?: boolean;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The maximum number of digits for the field.
       */
      "maxLength"?: number;
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPutLookupFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * An object containing the settings of the Lookup field.
       */
      "lookup"?: {
        /**
         * A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.
         */
        "lookupPickerFields"?: Array<string>;
        "relatedKeyField"?: string;
        "relatedApp"?: __Type587;
        /**
         * A list of data set for the **Field Mappings** setting.
         */
        "fieldMappings"?: Array<components["schemas"]["PreviewAppFormFieldsPutFieldMappingForm"]>;
        /**
         * The default sort order for the **Filter** setting.
         * For more data on query formats refer to the following document:
         * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
         */
        "sort"?: string;
        /**
         * The default filter query for the **Filter** setting.
         * For more data on query formats refer to the following document:
         * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
         * There are restrictions on the conditions that can be specified:
         * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
         * [Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)
         */
        "filterCond"?: string;
      };
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPutModifiedAtFieldForm": __Type585;
    "PreviewAppFormFieldsPutModifierFieldForm": __Type585;
    "PreviewAppFormFieldsPutMultipleCheckFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it also specified.
       * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
       */
      "defaultValue"?: Array<string>;
      /**
       * An object including data of the field's options.
       */
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsPutOptionForm"]>;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The layout of the options.
       * - `HORIZONTAL`: The options will be listed horizontally.
       * - `VERTICAL`: The options will be listed vertically.
       */
      "align"?: "HORIZONTAL" | "VERTICAL";
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPutMultipleLineTextFieldForm": __Type586;
    "PreviewAppFormFieldsPutMultipleSelectFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it also specified.
       * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
       */
      "defaultValue"?: Array<string>;
      /**
       * An object including data of the field's options.
       */
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsPutOptionForm"]>;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    /**
     * An object with data of the settings of the options.
     * Specify the current option names for this parameter. Options that are not specified will be deleted.
     * If a new option is specified for this parameter, it will be treated as a new option.
     */
    "PreviewAppFormFieldsPutOptionForm": {
      /**
       * The display order (ascending) of the option, when listed with the other options.
       * Required, if setting the `properties.{fieldcode}.options` parameter.
       */
      "index": number;
      /**
       * The display name of the option.
       * If a new option is specified for `properties.{fieldcode}.options.{optionname}`, specify the same value for this parameter.
       */
      "label"?: string;
    };
    "PreviewAppFormFieldsPutOrganizationSelectFieldForm": __Type583;
    "PreviewAppFormFieldsPutRecordIdFieldForm": __Type585;
    "PreviewAppFormFieldsPutReferenceTableFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * An object containing the settings of the Related Records field.
       */
      "referenceTable"?: {
        /**
         * An object containing data of the **Fetch Criteria** setting.
         */
        "condition"?: {
          /**
           * The field code of the field selected for **Field in datasource app**.
           */
          "relatedField"?: string;
          /**
           * The field code of the field selected for **Field in this app**.
           */
          "field"?: string;
        };
        /**
         * The **Max Records to Display at a Time** setting.
         * Specify one of the following: 1, 3, 5, 10, 20, 30, 40, 50
         */
        "size"?: number;
        /**
         * An object containing data of the **Datasource App** setting.
         * If this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.
         */
        "relatedApp"?: {
          /**
           * The App ID of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.
           * If both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.
           */
          "app"?: number;
          /**
           * The App Code of the Datasource App.
           * If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.
           * If both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.
           */
          "code"?: string;
        };
        /**
         * The **Display Order** setting, in a query format.
         * For more data on query formats refer to the following document:
         * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
         */
        "sort"?: string;
        /**
         * The **Filter** setting, in a query format.
         * For more data on query formats refer to the following document:
         * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
         * There are restrictions on the conditions that can be specified:
         * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
         * [Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)
         */
        "filterCond"?: string;
        /**
         * A list of field codes of fields specified in the **Datasource App Fields to Display** setting.
         */
        "displayFields"?: Array<string>;
      };
    };
    "PreviewAppFormFieldsPutSingleCheckFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it also specified.
       * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
       */
      "defaultValue"?: string;
      /**
       * An object including data of the field's options.
       */
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsPutOptionForm"]>;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The layout of the options.
       * - `HORIZONTAL`: The options will be listed horizontally.
       * - `VERTICAL`: The options will be listed vertically.
       */
      "align"?: "HORIZONTAL" | "VERTICAL";
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPutSingleLineTextFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The formula expression used in the field.
       */
      "expression"?: string;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it also specified.
       * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
       */
      "defaultValue"?: string;
      /**
       * The minimum number of digits for the field.
       */
      "minLength"?: number;
      /**
       * The **Prohibit duplicate values** option.
       * - `true`: Duplicate values will be prohibited.
       * - `false`: Duplicate values will not be prohibited.
       */
      "unique"?: boolean;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The maximum number of digits for the field.
       */
      "maxLength"?: number;
      /**
       * The **Hide formula** settings for the field.
       * - `true`: The formula will be hidden.
       * - `false`: The formula will be displayed.
       */
      "hideExpression"?: boolean;
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPutSingleSelectFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it also specified.
       * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
       */
      "defaultValue"?: string;
      /**
       * An object including data of the field's options.
       */
      "options"?: Record<string, components["schemas"]["PreviewAppFormFieldsPutOptionForm"]>;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPutStatusAssigneeFieldForm": __Type584;
    "PreviewAppFormFieldsPutStatusFieldForm": __Type584;
    "PreviewAppFormFieldsPutTableForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * An object containing data of fields in a table.
       * The parameters of this object are the same as the properties parameter.
       */
      "fields"?: __Container4;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
    };
    "PreviewAppFormFieldsPutTimeFieldForm": {
      /**
       * The **Hide field name** option.
       * - `true`: The field's name will be hidden.
       * - `false`: The field's name will be displayed.
       */
      "noLabel"?: boolean;
      /**
       * The field code of the field.
       * Field codes have the following limitations:
       * - The maximum character limit is 128.
       * - Duplicate field codes cannot exist.
       * - `_` is the only symbol that can be used.
       * - Numbers cannot be used to start a field code.
       */
      "code"?: string;
      /**
       * The default value.
       * For fields that can set multiple default values, specify the value as an array.
       * The `defaultNowValue` will take priority if it also specified.
       * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
       */
      "defaultValue"?: string;
      /**
       * The **Default to the record creation date** option.
       * - `true`: The record creation date will be used as the default value.
       * - `false`: The record creation date will not be used as the default value.
       */
      "defaultNowValue"?: boolean;
      /**
       * The field name.
       */
      "label"?: string;
      /**
       * The field type.
       * - `GROUP`: Group
       * - `GROUP_SELECT`: Group selection
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SUBTABLE`: Table
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CATEGORY"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "GROUP"
        | "GROUP_SELECT"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "ORGANIZATION_SELECT"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "STATUS"
        | "STATUS_ASSIGNEE"
        | "SUBTABLE"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
      );
      /**
       * The **Required field** option.
       * - `true`: The field will be a required field.
       * - `false`: The field will not be a required field.
       */
      "required"?: boolean;
    };
    "PreviewAppFormFieldsPutUserSelectFieldForm": __Type583;
    "PreviewAppFormLayoutGetCalcField": __Type575;
    "PreviewAppFormLayoutGetCreatedAtField": __Type575;
    "PreviewAppFormLayoutGetCreatorField": __Type575;
    "PreviewAppFormLayoutGetDateField": __Type575;
    "PreviewAppFormLayoutGetDatetimeField": __Type575;
    "PreviewAppFormLayoutGetDecimalField": __Type575;
    "PreviewAppFormLayoutGetEditorField": __Type580;
    "PreviewAppFormLayoutGetFileField": __Type575;
    "PreviewAppFormLayoutGetGroupRow": {
      "layout"?: Array<components["schemas"]["PreviewAppFormLayoutGetRow"]>;
      "code": string;
      "type": "ROW" | "SUBTABLE" | "GROUP";
    };
    "PreviewAppFormLayoutGetHrField": __Type582;
    "PreviewAppFormLayoutGetLabelField": __Type581;
    "PreviewAppFormLayoutGetLinkField": __Type575;
    "PreviewAppFormLayoutGetLookupField": __Type575;
    "PreviewAppFormLayoutGetModifiedAtField": __Type575;
    "PreviewAppFormLayoutGetModifierField": __Type575;
    "PreviewAppFormLayoutGetMultipleCheckField": __Type575;
    "PreviewAppFormLayoutGetMultipleLineTextField": __Type580;
    "PreviewAppFormLayoutGetMultipleSelectField": __Type575;
    "PreviewAppFormLayoutGetRecordIdField": __Type575;
    "PreviewAppFormLayoutGetReferenceTableField": __Type578;
    "PreviewAppFormLayoutGetRow": {
      "fields": Array<(
        components["schemas"]["PreviewAppFormLayoutGetLabelField"]
        | components["schemas"]["PreviewAppFormLayoutGetSingleLineTextField"]
        | components["schemas"]["PreviewAppFormLayoutGetMultipleLineTextField"]
        | components["schemas"]["PreviewAppFormLayoutGetEditorField"]
        | components["schemas"]["PreviewAppFormLayoutGetDecimalField"]
        | components["schemas"]["PreviewAppFormLayoutGetCalcField"]
        | components["schemas"]["PreviewAppFormLayoutGetMultipleCheckField"]
        | components["schemas"]["PreviewAppFormLayoutGetSingleCheckField"]
        | components["schemas"]["PreviewAppFormLayoutGetSingleSelectField"]
        | components["schemas"]["PreviewAppFormLayoutGetMultipleSelectField"]
        | components["schemas"]["PreviewAppFormLayoutGetFileField"]
        | components["schemas"]["PreviewAppFormLayoutGetDateField"]
        | components["schemas"]["PreviewAppFormLayoutGetDatetimeField"]
        | components["schemas"]["PreviewAppFormLayoutGetTimeField"]
        | components["schemas"]["PreviewAppFormLayoutGetUserSelectField"]
        | components["schemas"]["PreviewAppFormLayoutGetLinkField"]
        | components["schemas"]["PreviewAppFormLayoutGetLookupField"]
        | components["schemas"]["PreviewAppFormLayoutGetReferenceTableField"]
        | components["schemas"]["PreviewAppFormLayoutGetSpacerField"]
        | components["schemas"]["PreviewAppFormLayoutGetHrField"]
        | components["schemas"]["PreviewAppFormLayoutGetRecordIdField"]
        | components["schemas"]["PreviewAppFormLayoutGetCreatorField"]
        | components["schemas"]["PreviewAppFormLayoutGetCreatedAtField"]
        | components["schemas"]["PreviewAppFormLayoutGetModifierField"]
        | components["schemas"]["PreviewAppFormLayoutGetModifiedAtField"]
      ) & (Record<string, unknown>)>;
      "type": "ROW" | "SUBTABLE" | "GROUP";
    };
    "PreviewAppFormLayoutGetSingleCheckField": __Type575;
    "PreviewAppFormLayoutGetSingleLineTextField": __Type575;
    "PreviewAppFormLayoutGetSingleSelectField": __Type575;
    "PreviewAppFormLayoutGetSpacerField": __Type577;
    "PreviewAppFormLayoutGetSubtableRow": {
      "code": string;
      "fields": Array<(
        components["schemas"]["PreviewAppFormLayoutGetLabelField"]
        | components["schemas"]["PreviewAppFormLayoutGetSingleLineTextField"]
        | components["schemas"]["PreviewAppFormLayoutGetMultipleLineTextField"]
        | components["schemas"]["PreviewAppFormLayoutGetEditorField"]
        | components["schemas"]["PreviewAppFormLayoutGetDecimalField"]
        | components["schemas"]["PreviewAppFormLayoutGetCalcField"]
        | components["schemas"]["PreviewAppFormLayoutGetMultipleCheckField"]
        | components["schemas"]["PreviewAppFormLayoutGetSingleCheckField"]
        | components["schemas"]["PreviewAppFormLayoutGetSingleSelectField"]
        | components["schemas"]["PreviewAppFormLayoutGetMultipleSelectField"]
        | components["schemas"]["PreviewAppFormLayoutGetFileField"]
        | components["schemas"]["PreviewAppFormLayoutGetDateField"]
        | components["schemas"]["PreviewAppFormLayoutGetDatetimeField"]
        | components["schemas"]["PreviewAppFormLayoutGetTimeField"]
        | components["schemas"]["PreviewAppFormLayoutGetUserSelectField"]
        | components["schemas"]["PreviewAppFormLayoutGetLinkField"]
        | components["schemas"]["PreviewAppFormLayoutGetLookupField"]
        | components["schemas"]["PreviewAppFormLayoutGetReferenceTableField"]
        | components["schemas"]["PreviewAppFormLayoutGetSpacerField"]
        | components["schemas"]["PreviewAppFormLayoutGetHrField"]
        | components["schemas"]["PreviewAppFormLayoutGetRecordIdField"]
        | components["schemas"]["PreviewAppFormLayoutGetCreatorField"]
        | components["schemas"]["PreviewAppFormLayoutGetCreatedAtField"]
        | components["schemas"]["PreviewAppFormLayoutGetModifierField"]
        | components["schemas"]["PreviewAppFormLayoutGetModifiedAtField"]
      ) & (Record<string, unknown>)>;
      "type": "ROW" | "SUBTABLE" | "GROUP";
    };
    "PreviewAppFormLayoutGetTimeField": __Type575;
    "PreviewAppFormLayoutGetUserSelectField": __Type575;
    "PreviewAppFormLayoutPutCalcField": __Type572;
    "PreviewAppFormLayoutPutCreatedAtField": __Type572;
    "PreviewAppFormLayoutPutCreatorField": __Type572;
    "PreviewAppFormLayoutPutDateField": __Type572;
    "PreviewAppFormLayoutPutDatetimeField": __Type572;
    "PreviewAppFormLayoutPutDecimalField": __Type572;
    "PreviewAppFormLayoutPutEditorField": __Type574;
    "PreviewAppFormLayoutPutFileField": __Type572;
    "PreviewAppFormLayoutPutGroupRow": {
      /**
       * A list of field layouts for each row inside a Group field.
       * The parameters for this are the same for the `layout` property.
       */
      "layout"?: Array<components["schemas"]["PreviewAppFormLayoutPutRow"]>;
      /**
       * The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.
       */
      "code": string;
      /**
       * The type of row.
       * - `ROW`: A normal row of fields.
       * - `SUBTABLE`: A Table.
       * - `GROUP`: A Group field.
       */
      "type": "ROW" | "SUBTABLE" | "GROUP";
    };
    "PreviewAppFormLayoutPutHrField": {
      /**
       * The element ID to set to the following field:
       * - Label
       * - Blank space
       * - Border
       * Specify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.
       * If ignored, an empty string is set.
       */
      "elementId"?: string;
      /**
       * An object with data of the field's size.
       * Depending on how the field is placed, the field may not become the size that you specified.
       */
      "size"?: __Type571;
      /**
       * The type of field.
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `HR`: Border
       * - `LABEL`: Label
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SPACER`: Blank space
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "HR"
        | "LABEL"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "SPACER"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
        | "ORGANIZATION_SELECT"
        | "GROUP_SELECT"
      );
    };
    "PreviewAppFormLayoutPutLabelField": {
      /**
       * The element ID to set to the following field:
       * - Label
       * - Blank space
       * - Border
       * Specify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.
       * If ignored, an empty string is set.
       */
      "elementId"?: string;
      /**
       * An object with data of the field's size.
       * Depending on how the field is placed, the field may not become the size that you specified.
       */
      "size"?: __Type571;
      /**
       * The text to set into the Label field.
       * Only specify for Label fields. If ignored, an empty string is set.
       */
      "label"?: string;
      /**
       * The type of field.
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `HR`: Border
       * - `LABEL`: Label
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SPACER`: Blank space
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "HR"
        | "LABEL"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "SPACER"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
        | "ORGANIZATION_SELECT"
        | "GROUP_SELECT"
      );
    };
    "PreviewAppFormLayoutPutLinkField": __Type572;
    "PreviewAppFormLayoutPutLookupField": __Type572;
    "PreviewAppFormLayoutPutModifiedAtField": __Type572;
    "PreviewAppFormLayoutPutModifierField": __Type572;
    "PreviewAppFormLayoutPutMultipleCheckField": __Type572;
    "PreviewAppFormLayoutPutMultipleLineTextField": __Type574;
    "PreviewAppFormLayoutPutMultipleSelectField": __Type572;
    "PreviewAppFormLayoutPutRecordIdField": __Type572;
    "PreviewAppFormLayoutPutReferenceTableField": {
      /**
       * The field code of the field. Ignore, if the field is a Label, Blank space or a Border.
       */
      "code": string;
      /**
       * The type of field.
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `HR`: Border
       * - `LABEL`: Label
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SPACER`: Blank space
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "HR"
        | "LABEL"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "SPACER"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
        | "ORGANIZATION_SELECT"
        | "GROUP_SELECT"
      );
    };
    "PreviewAppFormLayoutPutRow": {
      /**
       * The list of fields in the row.
       */
      "fields": Array<(
        components["schemas"]["PreviewAppFormLayoutPutLabelField"]
        | components["schemas"]["PreviewAppFormLayoutPutSingleLineTextField"]
        | components["schemas"]["PreviewAppFormLayoutPutMultipleLineTextField"]
        | components["schemas"]["PreviewAppFormLayoutPutEditorField"]
        | components["schemas"]["PreviewAppFormLayoutPutDecimalField"]
        | components["schemas"]["PreviewAppFormLayoutPutCalcField"]
        | components["schemas"]["PreviewAppFormLayoutPutMultipleCheckField"]
        | components["schemas"]["PreviewAppFormLayoutPutSingleCheckField"]
        | components["schemas"]["PreviewAppFormLayoutPutSingleSelectField"]
        | components["schemas"]["PreviewAppFormLayoutPutMultipleSelectField"]
        | components["schemas"]["PreviewAppFormLayoutPutFileField"]
        | components["schemas"]["PreviewAppFormLayoutPutDateField"]
        | components["schemas"]["PreviewAppFormLayoutPutDatetimeField"]
        | components["schemas"]["PreviewAppFormLayoutPutTimeField"]
        | components["schemas"]["PreviewAppFormLayoutPutUserSelectField"]
        | components["schemas"]["PreviewAppFormLayoutPutLinkField"]
        | components["schemas"]["PreviewAppFormLayoutPutLookupField"]
        | components["schemas"]["PreviewAppFormLayoutPutReferenceTableField"]
        | components["schemas"]["PreviewAppFormLayoutPutSpacerField"]
        | components["schemas"]["PreviewAppFormLayoutPutHrField"]
        | components["schemas"]["PreviewAppFormLayoutPutRecordIdField"]
        | components["schemas"]["PreviewAppFormLayoutPutCreatorField"]
        | components["schemas"]["PreviewAppFormLayoutPutCreatedAtField"]
        | components["schemas"]["PreviewAppFormLayoutPutModifierField"]
        | components["schemas"]["PreviewAppFormLayoutPutModifiedAtField"]
      ) & (Record<string, unknown>)>;
      /**
       * The type of row.
       * - `ROW`: A normal row of fields.
       * - `SUBTABLE`: A Table.
       * - `GROUP`: A Group field.
       */
      "type": "ROW" | "SUBTABLE" | "GROUP";
    };
    "PreviewAppFormLayoutPutSingleCheckField": __Type572;
    "PreviewAppFormLayoutPutSingleLineTextField": __Type572;
    "PreviewAppFormLayoutPutSingleSelectField": __Type572;
    "PreviewAppFormLayoutPutSpacerField": {
      /**
       * The element ID to set to the following field:
       * - Label
       * - Blank space
       * - Border
       * Specify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.
       * If ignored, an empty string is set.
       */
      "elementId"?: string;
      /**
       * An object with data of the field's size.
       * Depending on how the field is placed, the field may not become the size that you specified.
       */
      "size"?: {
        /**
         * The width of the field in pixels.
         * The width can be set for the following fields:
         * - Attachment
         * - Blank space
         * - Border
         * - Calculated
         * - Check box
         * - Created by
         * - Created datetime
         * - Date and time
         * - Date
         * - Drop-down
         * - Label
         * - Link
         * - Lookup
         * - Multi-choice
         * - Number
         * - Radio button
         * - Record number
         * - Rich text
         * - Text Area
         * - Text
         * - Time
         * - Updated by
         * - Updated datetime
         * - User selection
         */
        "width"?: number;
        /**
         * The height of the field in pixels, including the height of the field name.
         * Only Blank space fields can use this parameter.
         */
        "height"?: number;
      };
      /**
       * The type of field.
       * - `CALC`: Calculated
       * - `CHECK_BOX`: Check box
       * - `CREATED_TIME`: Created datetime
       * - `CREATOR`: Created by
       * - `DATE`: Date
       * - `DATETIME`: Date and time
       * - `DROP_DOWN`: Drop-down
       * - `FILE`: Attachment
       * - `HR`: Border
       * - `LABEL`: Label
       * - `LINK`: Link
       * - `MODIFIER`: Updated by
       * - `MULTI_LINE_TEXT`: Text Area
       * - `MULTI_SELECT`: Multi-choice
       * - `NUMBER`: Number
       * - `ORGANIZATION_SELECT`: Department selection
       * - `RADIO_BUTTON`: Radio button
       * - `RECORD_NUMBER`: Record number
       * - `REFERENCE_TABLE`: Related Records
       * - `RICH_TEXT`: Rich text
       * - `SINGLE_LINE_TEXT`: Text
       * - `SPACER`: Blank space
       * - `TIME`: Time
       * - `UPDATED_TIME`: Updated datetime
       * - `USER_SELECT`: User selection
       * For Lookup fields, specify depending on the Key field type it's looking up.
       */
      "type": (
        "CALC"
        | "CHECK_BOX"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "DROP_DOWN"
        | "FILE"
        | "HR"
        | "LABEL"
        | "LINK"
        | "MODIFIER"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "NUMBER"
        | "RADIO_BUTTON"
        | "RECORD_NUMBER"
        | "REFERENCE_TABLE"
        | "RICH_TEXT"
        | "SINGLE_LINE_TEXT"
        | "SPACER"
        | "TIME"
        | "UPDATED_TIME"
        | "USER_SELECT"
        | "ORGANIZATION_SELECT"
        | "GROUP_SELECT"
      );
    };
    "PreviewAppFormLayoutPutSubtableRow": {
      /**
       * The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.
       */
      "code": string;
      /**
       * The list of fields in the row.
       */
      "fields": Array<(
        components["schemas"]["PreviewAppFormLayoutPutLabelField"]
        | components["schemas"]["PreviewAppFormLayoutPutSingleLineTextField"]
        | components["schemas"]["PreviewAppFormLayoutPutMultipleLineTextField"]
        | components["schemas"]["PreviewAppFormLayoutPutEditorField"]
        | components["schemas"]["PreviewAppFormLayoutPutDecimalField"]
        | components["schemas"]["PreviewAppFormLayoutPutCalcField"]
        | components["schemas"]["PreviewAppFormLayoutPutMultipleCheckField"]
        | components["schemas"]["PreviewAppFormLayoutPutSingleCheckField"]
        | components["schemas"]["PreviewAppFormLayoutPutSingleSelectField"]
        | components["schemas"]["PreviewAppFormLayoutPutMultipleSelectField"]
        | components["schemas"]["PreviewAppFormLayoutPutFileField"]
        | components["schemas"]["PreviewAppFormLayoutPutDateField"]
        | components["schemas"]["PreviewAppFormLayoutPutDatetimeField"]
        | components["schemas"]["PreviewAppFormLayoutPutTimeField"]
        | components["schemas"]["PreviewAppFormLayoutPutUserSelectField"]
        | components["schemas"]["PreviewAppFormLayoutPutLinkField"]
        | components["schemas"]["PreviewAppFormLayoutPutLookupField"]
        | components["schemas"]["PreviewAppFormLayoutPutReferenceTableField"]
        | components["schemas"]["PreviewAppFormLayoutPutSpacerField"]
        | components["schemas"]["PreviewAppFormLayoutPutHrField"]
        | components["schemas"]["PreviewAppFormLayoutPutRecordIdField"]
        | components["schemas"]["PreviewAppFormLayoutPutCreatorField"]
        | components["schemas"]["PreviewAppFormLayoutPutCreatedAtField"]
        | components["schemas"]["PreviewAppFormLayoutPutModifierField"]
        | components["schemas"]["PreviewAppFormLayoutPutModifiedAtField"]
      ) & (Record<string, unknown>)>;
      /**
       * The type of row.
       * - `ROW`: A normal row of fields.
       * - `SUBTABLE`: A Table.
       * - `GROUP`: A Group field.
       */
      "type": "ROW" | "SUBTABLE" | "GROUP";
    };
    "PreviewAppFormLayoutPutTimeField": __Type572;
    "PreviewAppFormLayoutPutUserSelectField": __Type572;
    "PreviewAppNotificationsGeneralGetNotification": __Type570;
    "PreviewAppNotificationsGeneralPutNotification": {
      /**
       * Option to notify the entity when a record is edited.
       * - `true`: Notify when a record is edited
       * - `false`: Do not notify when a record is edited
       * If ignored, this value is false.
       */
      "recordEdited"?: boolean;
      /**
       * Option to notify the entity when a record is added.
       * - `true`: Notify when a record is added
       * - `false`: Do not notify when a record is added
       * If ignored, this value is false.
       */
      "recordAdded"?: boolean;
      /**
       * Option to notify the entity when a status is changed.
       * - `true`: Notify when a status is changed
       * - `false`: Do not notify when a status is changed
       * If ignored, this value is false.
       */
      "statusChanged"?: boolean;
      /**
       * The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.
       * - `true`: Affiliated departments do inherit the General Notification settings
       * - `false`: Affiliated departments do not inherit the General Notification settings
       * If ignored, this value is false.
       */
      "includeSubs"?: boolean;
      /**
       * An object containing data of the entity the General Notification settings are configured to.
       * Required when specifying the **notifications** parameter.
       */
      "entity": {
        /**
         * The code of the entity the General Notification settings are configured to.
         * Specify the field code if the **notifications[].entity.type** parameter is specified as **FIELD_ENTITY**.
         * For guest users, add **guest/** before the login name.
         * Required when specifying the **entity** parameter.
         */
        "code": string;
        /**
         * The type of the entity the General Notification settings are configured to.
         * - **USER**: User
         * - **GROUP**: Group
         * - **ORGANIZATION**: Department
         * - **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields
         * Required when specifying the **entity** parameter.
         */
        "type": "USER" | "GROUP" | "ORGANIZATION" | "FIELD_ENTITY";
      };
      /**
       * Option to notify the entity when a file is imported.
       * - `true`: Notify when a file is imported
       * - `false`: Do not notify when a file is imported
       * If ignored, this value is false.
       */
      "fileImported"?: boolean;
      /**
       * Option to notify the entity when a comment is posted.
       * - `true`: Notify when a comment is posted
       * - `false`: Do not notify when a comment is posted
       * If ignored, this value is false.
       */
      "commentAdded"?: boolean;
    };
    "PreviewAppNotificationsPerRecordGetNotification": {
      "filterCond"?: string;
      "title"?: string;
      "targets"?: Array<components["schemas"]["PreviewAppNotificationsPerRecordGetTarget"]>;
    };
    "PreviewAppNotificationsPerRecordGetTarget": __Type549;
    "PreviewAppNotificationsPerRecordPutNotification": {
      /**
       * The record's filter condition in query string format.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * There are restrictions on the conditions that can be specified:
       * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
       * [Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)
       * Required when specifying the **notifications** parameter.
       */
      "filterCond": string;
      /**
       * The notification subject saved under "Summary".
       * If ignored, the notification subject will be an empty string.
       */
      "title"?: string;
      /**
       * An array of objects containing the recipients of the Per Record Notification.
       * If the array is empty, the Per Record Notification will not have a recipient.
       * Required when specifying the **notifications** parameter.
       */
      "targets": Array<components["schemas"]["PreviewAppNotificationsPerRecordPutTarget"]>;
    };
    "PreviewAppNotificationsPerRecordPutTarget": {
      /**
       * The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.
       * - `true`: Affiliated departments do inherit the Per Record Notification settings
       * - `false`: Affiliated departments do not inherit the Per Record Notification settings
       * If ignored, this value is false.
       */
      "includeSubs"?: boolean;
      /**
       * An object containing entity details per recipient of the Per Record Notification.
       * Required when specifying the **notifications** parameter.
       */
      "entity": {
        /**
         * The code of the entity the Per Record Notification settings are configured to.
         * Specify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.
         * For guest users, add **guest/** before the login name.
         * Required when specifying the **entity** parameter.
         */
        "code": string;
        /**
         * The type of the entity the Per Record Notification settings are configured to.
         * - **USER**: User
         * - **GROUP**: Group
         * - **ORGANIZATION**: Department
         * - **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields
         * Required when specifying the **entity** parameter.
         */
        "type": "USER" | "GROUP" | "ORGANIZATION" | "FIELD_ENTITY";
      };
    };
    "PreviewAppNotificationsReminderGetNotification": {
      "timing"?: (components["schemas"]["PreviewAppNotificationsReminderGetTimingRelative"] | components["schemas"]["PreviewAppNotificationsReminderGetTimingAbsolute"]) & (Record<string, unknown>);
      "filterCond"?: string;
      "title"?: string;
      "targets"?: Array<components["schemas"]["PreviewAppNotificationsReminderGetTarget"]>;
    };
    "PreviewAppNotificationsReminderGetTarget": __Type549;
    "PreviewAppNotificationsReminderGetTimingAbsolute": __Type569;
    "PreviewAppNotificationsReminderGetTimingRelative": __Type568;
    "PreviewAppNotificationsReminderPutNotification": {
      /**
       * An object containing the Reminder notification's timing.
       * Required when specifying the **notifications** parameter.
       */
      "timing": (components["schemas"]["PreviewAppNotificationsReminderPutTimingRelative"] | components["schemas"]["PreviewAppNotificationsReminderPutTimingAbsolute"]) & (Record<string, unknown>);
      /**
       * The record's filter condition in query string format.
       * For more information on query formats refer to the following article:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * There are restrictions on the conditions that can be specified:
       * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
       * [Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)
       * The following cases will have the same result:
       * - "All records" is specified.
       * - "null" is specified.
       * - An empty string is specified.
       * - The parameter is ignored.
       * The request will fail if a deleted User, Group, or Organization is specified in the filter condition.
       */
      "filterCond"?: string;
      /**
       * The notification subject that is saved under "Summary".
       * The maximum limit is 100 characters.
       * If ignored, the notification subject will be an empty string.
       */
      "title"?: string;
      /**
       * An array of objects containing the recipients of the Reminder Notification.
       * Required when specifying the **notifications** parameter.
       */
      "targets": Array<components["schemas"]["PreviewAppNotificationsReminderPutTarget"]>;
    };
    "PreviewAppNotificationsReminderPutTarget": {
      /**
       * The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.
       * - `true`: Affiliated departments do inherit the Reminder Notification settings
       * - `false`: Affiliated departments do not inherit the Reminder Notification settings
       * If ignored, this value is false.
       */
      "includeSubs"?: boolean;
      /**
       * An object containing entity details per recipient of the Reminder Notification.
       * Required when specifying the **notifications[].targets** parameter.
       */
      "entity": {
        /**
         * The code of the entity the Reminder Notification settings are configured to.
         * Specify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.
         * For guest users, the login name is preceded by **guest/**.
         * Required when specifying the **notifications[].targets[].entity** parameter.
         */
        "code": string;
        /**
         * The type of the entity the Reminder Notification settings are configured to.
         * - **USER**: User
         * - **GROUP**: Group
         * - **ORGANIZATION**: Department
         * - **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields
         * For Apps in a guest space, specifying a Department will result in an error.
         * Required when specifying the **notifications[].targets[].entity** parameter.
         */
        "type": "USER" | "GROUP" | "ORGANIZATION" | "FIELD_ENTITY";
      };
    };
    "PreviewAppNotificationsReminderPutTimingAbsolute": {
      /**
       * The field code of the field used to determine the Reminder notification's timing.
       * The field code of the following fields can be used:
       * - Created datetime
       * - Updated datetime
       * - Date
       * - Date and time
       * Required when specifying the **notifications[].timing** parameter.
       */
      "code": string;
      /**
       * The time when the Reminder notification is sent.
       * Input the time in **HH:MM** format.
       * MM must be "00", "10", "20", "30", "40" or "50".
       * Examples: "09:00", "14:30", or "23:50"
       * Required when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.hoursLater** parameter.
       */
      "time": string;
      /**
       * The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.
       * Input a negative value for the number of days before the **notifications[].timing.code** date/datetime.
       * The value must be between -10000 and 10000.
       * Required when specifying the **notifications[].timing** parameter.
       */
      "daysLater": number;
    };
    "PreviewAppNotificationsReminderPutTimingRelative": {
      /**
       * The number of hours after the **notifications[].timing.code** datetime shifted by **daysLater** when the Reminder notification is sent.
       * Input a negative value for the number of hours before the **notifications[].timing.code** datetime.
       * The value must be between -10000 and 10000.
       * Required when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.time** parameter.
       */
      "hoursLater": number;
      /**
       * The field code of the field used to determine the Reminder notification's timing.
       * The field code of the following fields can be used:
       * - Created datetime
       * - Updated datetime
       * - Date
       * - Date and time
       * Required when specifying the **notifications[].timing** parameter.
       */
      "code": string;
      /**
       * The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.
       * Input a negative value for the number of days before the **notifications[].timing.code** date/datetime.
       * The value must be between -10000 and 10000.
       * Required when specifying the **notifications[].timing** parameter.
       */
      "daysLater": number;
    };
    "PreviewAppPluginsGetPluginForm": __Type567;
    "PreviewAppReportsGetFieldAggregation": __Type566;
    "PreviewAppReportsGetGroup": {
      "code"?: string;
    };
    "PreviewAppReportsGetGroupDate": __Type565;
    "PreviewAppReportsGetGroupDateTime": __Type564;
    "PreviewAppReportsGetGroupTime": __Type563;
    "PreviewAppReportsGetPeriodDay": __Type562;
    "PreviewAppReportsGetPeriodHour": __Type561;
    "PreviewAppReportsGetPeriodMonth": __Type560;
    "PreviewAppReportsGetPeriodQuarter": __Type559;
    "PreviewAppReportsGetPeriodWeek": __Type558;
    "PreviewAppReportsGetPeriodYear": __Type557;
    "PreviewAppReportsGetRecordAggregation": {
      "type"?: "COUNT";
    };
    "PreviewAppReportsGetReport": {
      "periodicReport"?: ({
        "period"?: (
          components["schemas"]["PreviewAppReportsGetPeriodYear"]
          | components["schemas"]["PreviewAppReportsGetPeriodQuarter"]
          | components["schemas"]["PreviewAppReportsGetPeriodMonth"]
          | components["schemas"]["PreviewAppReportsGetPeriodWeek"]
          | components["schemas"]["PreviewAppReportsGetPeriodDay"]
          | components["schemas"]["PreviewAppReportsGetPeriodHour"]
        ) & (Record<string, unknown>);
        "active"?: boolean;
      }) | null;
      "chartType"?: (
        "PIE"
        | "LINE"
        | "SPLINE"
        | "TABLE"
        | "PIVOT_TABLE"
        | "BAR"
        | "COLUMN"
        | "AREA"
        | "SPLINE_AREA"
      );
      "name"?: string;
      "index"?: number;
      "groups"?: Array<(
        components["schemas"]["PreviewAppReportsGetGroup"]
        | components["schemas"]["PreviewAppReportsGetGroupDateTime"]
        | components["schemas"]["PreviewAppReportsGetGroupDate"]
        | components["schemas"]["PreviewAppReportsGetGroupTime"]
      ) & (Record<string, unknown>)>;
      "id"?: number;
      "filterCond"?: string;
      "aggregations"?: Array<(components["schemas"]["PreviewAppReportsGetRecordAggregation"] | components["schemas"]["PreviewAppReportsGetFieldAggregation"]) & (Record<string, unknown>)>;
      "sorts"?: Array<components["schemas"]["PreviewAppReportsGetSort"]>;
    };
    "PreviewAppReportsGetReportWithChartMode": {
      "periodicReport"?: ({
        "period"?: (
          components["schemas"]["PreviewAppReportsGetPeriodYear"]
          | components["schemas"]["PreviewAppReportsGetPeriodQuarter"]
          | components["schemas"]["PreviewAppReportsGetPeriodMonth"]
          | components["schemas"]["PreviewAppReportsGetPeriodWeek"]
          | components["schemas"]["PreviewAppReportsGetPeriodDay"]
          | components["schemas"]["PreviewAppReportsGetPeriodHour"]
        ) & (Record<string, unknown>);
        "active"?: boolean;
      }) | null;
      "chartType"?: (
        "PIE"
        | "LINE"
        | "SPLINE"
        | "TABLE"
        | "PIVOT_TABLE"
        | "BAR"
        | "COLUMN"
        | "AREA"
        | "SPLINE_AREA"
      );
      "name"?: string;
      "index"?: number;
      "groups"?: Array<(
        components["schemas"]["PreviewAppReportsGetGroup"]
        | components["schemas"]["PreviewAppReportsGetGroupDateTime"]
        | components["schemas"]["PreviewAppReportsGetGroupDate"]
        | components["schemas"]["PreviewAppReportsGetGroupTime"]
      ) & (Record<string, unknown>)>;
      "id"?: number;
      "chartMode"?: "NORMAL" | "STACKED" | "PERCENTAGE";
      "filterCond"?: string;
      "aggregations"?: Array<(components["schemas"]["PreviewAppReportsGetRecordAggregation"] | components["schemas"]["PreviewAppReportsGetFieldAggregation"]) & (Record<string, unknown>)>;
      "sorts"?: Array<components["schemas"]["PreviewAppReportsGetSort"]>;
    };
    "PreviewAppReportsGetSort": __Type556;
    "PreviewAppReportsPutFieldAggregation": {
      /**
       * The field code of the field to be used in the "Function" option.
       * Elements with **type** set to **SUM** or **AVERAGE** can specify the following fields:
       * - **Number** fields
       * - **Calculated** fields (Number)
       * - **Calculated** fields (Number with thousands separator)
       * - **Calculated** fields (Hours & minutes) within tables
       * - **Calculated** fields (Days & hours & minutes) within tables
       * - **Lookup** fields with the Key Field set as a **Number** field
       * Elements with **type** set to **MAX** or **MIN** can specify the following fields:
       * - **Number** field
       * - **Calculated** fields (Number)
       * - **Calculated** fields (Number with thousands separator)
       * - **Calculated** fields (Date & time) within tables
       * - **Calculated** fields (Date) within tables
       * - **Calculated** fields (Time) within tables
       * - **Calculated** fields (Hours & minutes) within tables
       * - **Calculated** fields (Days & hours & minutes) within tables
       * - **Date** fields within tables
       * - **Date and time** fields within tables
       * - **Time** fields within tables
       * - **Created datetime** fields within tables
       * - **Updated datetime** fields within tables
       * - **Lookup** fields with the Key Field set as a **Number** field
       * Required for each element of the **reports.{graphname}.aggregations** parameter, except for elements with **type** set to **COUNT**.
       */
      "code": string;
      /**
       * The type of the "Function" option.
       * - **COUNT**: number of records
       * - **SUM**: Total
       * - **AVERAGE**: Average
       * - **MAX**: Maximum
       * - **MIN**: Minimum
       * Required when specifying the **reports.{graphname}.aggregations** parameter.
       */
      "type": "SUM" | "AVERAGE" | "MAX" | "MIN";
    };
    "PreviewAppReportsPutGroup": {
      /**
       * The field code of the field used to determine the "Group by" option.
       * Required when specifying the **reports.{graphname}.groups** parameter.
       */
      "code": string;
      /**
       * The time unit used for the "Group by" option.
       * - **YEAR**: by the year
       * - **QUARTER**: by the quarter
       * - **MONTH**: by the month
       * - **WEEK**: by the week
       * - **DAY**: by the day
       * - **HOUR**: by the hour
       * - **MINUTE**: by the minute
       * The following time units ​​can be specified for each field type set to **reports.{graphname}.groups[].code**:
       * - Created datetime: All values
       * - Updated datetime: All values
       * - Date and time: All values
       * - Date: **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**
       * - Time: **HOUR** or **MINUTE**
       * Required if one of the fields above is specified in **reports.{graphname}.groups[].code**.
       */
      "per"?: "YEAR" | "QUARTER" | "MONTH" | "WEEK" | "DAY" | "HOUR" | "MINUTE";
    };
    "PreviewAppReportsPutPeriodDay": {
      /**
       * The time when the Periodic Report will be generated.
       * Input the time in **HH:MM** format.
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.
       */
      "time": string;
      /**
       * The time interval type used to determine when to generate the Periodic Reports.
       * - **YEAR**: by the year
       * - **QUARTER**: by the quarter
       * - **MONTH**: by the month
       * - **WEEK**: by the week
       * - **DAY**: by the day
       * - **HOUR**: by the hour
       * Required when specifying the **reports.{graphname}.periodicReport.period** parameter.
       */
      "every": "YEAR" | "QUARTER" | "MONTH" | "WEEK" | "DAY" | "HOUR";
    };
    "PreviewAppReportsPutPeriodHour": {
      /**
       * The time interval type used to determine when to generate the Periodic Reports.
       * - **YEAR**: by the year
       * - **QUARTER**: by the quarter
       * - **MONTH**: by the month
       * - **WEEK**: by the week
       * - **DAY**: by the day
       * - **HOUR**: by the hour
       * Required when specifying the **reports.{graphname}.periodicReport.period** parameter.
       */
      "every": "YEAR" | "QUARTER" | "MONTH" | "WEEK" | "DAY" | "HOUR";
      /**
       * The minute when the hourly Periodic Report will be generated.
       * Set as "0", "10", "20", "30", "40" or "50".
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **HOUR**.
       */
      "minute": number;
    };
    /**
     * An object containing the "Periodic Reports" options.
     * If the "Periodic Reports" option is active, no graph settings can be updated except for the following:
     * - **reports.{graphname}.name**
     * - **reports.{graphname}.index**
     * - **reports.{graphname}.periodicReport.active**
     * If this parameter is ignored, no changes will be made to the "Periodic Reports" options.
     */
    "PreviewAppReportsPutPeriodicReport": {
      /**
       * An object containing the "Period" options.
       * When updating the Periodic Report, either ignore this parameter or keep the parameters the same. Otherwise, an error will be returned.
       * Required when adding a new graph.
       */
      "period"?: (
        components["schemas"]["PreviewAppReportsPutPeriodYear"]
        | components["schemas"]["PreviewAppReportsPutPeriodQuarter"]
        | components["schemas"]["PreviewAppReportsPutPeriodMonth"]
        | components["schemas"]["PreviewAppReportsPutPeriodWeek"]
        | components["schemas"]["PreviewAppReportsPutPeriodDay"]
        | components["schemas"]["PreviewAppReportsPutPeriodHour"]
      ) & (Record<string, unknown>);
      /**
       * The activation status of the "Periodic Reports" option.
       * - `true`: Active
       * - `false`: Inactive
       * If this parameter is ignored when creating a new Periodic Report, this value is set to true.
       * If this parameter is ignored when updating an existing Periodic Report, this value is not updated.
       */
      "active"?: boolean;
    };
    "PreviewAppReportsPutPeriodMonth": {
      /**
       * The day when the Periodic Report will be generated.
       * - Integers from 1 to 31: The specific day of the month
       * - **END_OF_MONTH**: The last day of the month*
       * *Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.
       */
      "dayOfMonth": string;
      /**
       * The time when the Periodic Report will be generated.
       * Input the time in **HH:MM** format.
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.
       */
      "time": string;
      /**
       * The time interval type used to determine when to generate the Periodic Reports.
       * - **YEAR**: by the year
       * - **QUARTER**: by the quarter
       * - **MONTH**: by the month
       * - **WEEK**: by the week
       * - **DAY**: by the day
       * - **HOUR**: by the hour
       * Required when specifying the **reports.{graphname}.periodicReport.period** parameter.
       */
      "every": "YEAR" | "QUARTER" | "MONTH" | "WEEK" | "DAY" | "HOUR";
    };
    "PreviewAppReportsPutPeriodQuarter": {
      /**
       * The day when the Periodic Report will be generated.
       * - Integers from 1 to 31: The specific day of the month
       * - **END_OF_MONTH**: The last day of the month*
       * *Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.
       */
      "dayOfMonth": string;
      /**
       * The months when the quarterly Periodic Report will be generated.
       * - **JAN_APR_JUL_OCT**: January, April, July, October
       * - **FEB_MAY_AUG_NOV**: February, May, August, November
       * - **MAR_JUN_SEP_DEC**: March, June, September, December
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER**.
       */
      "pattern": "JAN_APR_JUL_OCT" | "FEB_MAY_AUG_NOV" | "MAR_JUN_SEP_DEC";
      /**
       * The time when the Periodic Report will be generated.
       * Input the time in **HH:MM** format.
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.
       */
      "time": string;
      /**
       * The time interval type used to determine when to generate the Periodic Reports.
       * - **YEAR**: by the year
       * - **QUARTER**: by the quarter
       * - **MONTH**: by the month
       * - **WEEK**: by the week
       * - **DAY**: by the day
       * - **HOUR**: by the hour
       * Required when specifying the **reports.{graphname}.periodicReport.period** parameter.
       */
      "every": "YEAR" | "QUARTER" | "MONTH" | "WEEK" | "DAY" | "HOUR";
    };
    "PreviewAppReportsPutPeriodWeek": {
      /**
       * The day of the week when the Periodic Report will be generated.
       * - **SUNDAY**
       * - **MONDAY**
       * - **TUESDAY**
       * - **WEDNESDAY**
       * - **THURSDAY**
       * - **FRIDAY**
       * - **SATURDAY**
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **WEEK**.
       */
      "dayOfWeek": "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      /**
       * The time when the Periodic Report will be generated.
       * Input the time in **HH:MM** format.
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.
       */
      "time": string;
      /**
       * The time interval type used to determine when to generate the Periodic Reports.
       * - **YEAR**: by the year
       * - **QUARTER**: by the quarter
       * - **MONTH**: by the month
       * - **WEEK**: by the week
       * - **DAY**: by the day
       * - **HOUR**: by the hour
       * Required when specifying the **reports.{graphname}.periodicReport.period** parameter.
       */
      "every": "YEAR" | "QUARTER" | "MONTH" | "WEEK" | "DAY" | "HOUR";
    };
    "PreviewAppReportsPutPeriodYear": {
      /**
       * The month when the Periodic Report will be generated.
       * Specify the month as an integer, ranging from 1 (January) to 12 (December).
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**.
       */
      "month": number;
      /**
       * The day when the Periodic Report will be generated.
       * - Integers from 1 to 31: The specific day of the month
       * - **END_OF_MONTH**: The last day of the month*
       * *Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.
       */
      "dayOfMonth": number;
      /**
       * The time when the Periodic Report will be generated.
       * Input the time in **HH:MM** format.
       * Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.
       */
      "time": string;
      /**
       * The time interval type used to determine when to generate the Periodic Reports.
       * - **YEAR**: by the year
       * - **QUARTER**: by the quarter
       * - **MONTH**: by the month
       * - **WEEK**: by the week
       * - **DAY**: by the day
       * - **HOUR**: by the hour
       * Required when specifying the **reports.{graphname}.periodicReport.period** parameter.
       */
      "every": "YEAR" | "QUARTER" | "MONTH" | "WEEK" | "DAY" | "HOUR";
    };
    "PreviewAppReportsPutRecordAggregation": {
      /**
       * The type of the "Function" option.
       * - **COUNT**: number of records
       * - **SUM**: Total
       * - **AVERAGE**: Average
       * - **MAX**: Maximum
       * - **MIN**: Minimum
       * Required when specifying the **reports.{graphname}.aggregations** parameter.
       */
      "type": "COUNT";
    };
    "PreviewAppReportsPutReport": {
      "periodicReport"?: components["schemas"]["PreviewAppReportsPutPeriodicReport"];
      /**
       * The chart type of the graph. For more information, refer to the following article:
       * [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581)
       * - **BAR**: Bar chart
       * - **COLUMN**: Column chart
       * - **PIE**: Pie chart
       * - **LINE**: Line chart
       * - **PIVOT_TABLE**: Pivot Table
       * - **TABLE**: Table
       * - **AREA**: Area chart
       * - **SPLINE**: Spline chart
       * - **SPLINE_AREA**: Spline area chart
       * Required when updating an existing graph, or creating a new graph.
       */
      "chartType": (
        "PIE"
        | "LINE"
        | "SPLINE"
        | "TABLE"
        | "PIVOT_TABLE"
        | "BAR"
        | "COLUMN"
        | "AREA"
        | "SPLINE_AREA"
      );
      /**
       * The name of the graph.
       * 1 to 64 characters can be specified.
       * When adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.
       * Required when adding a new graph.
       */
      "name"?: string;
      /**
       * The order of the graphs.
       * The graph is sorted in ascending order, starting from 0.
       * The request will fail if there are duplicate values.
       * Required when updating an existing graph, or creating a new graph.
       */
      "index": number;
      /**
       * An array of objects containing the "Group by" options.
       * The order of the objects are in the order of "Level 1", "Level 2", and "Level 3".
       * The request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.
       * Required when adding a new graph.
       */
      "groups"?: Array<components["schemas"]["PreviewAppReportsPutGroup"]>;
      /**
       * The record's filter condition in query string format that reflects the "Filter" option.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * There are restrictions on the conditions that can be specified:
       * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
       * If this parameter is ignored for a new graph, it is the same as when "All records" is specified.
       * If this parameter is ignored for an existing graph, the filter setting will not be changed.
       * The request will fail if a deleted User, Group, or Organization is specified in the filter condition.
       */
      "filterCond"?: string;
      /**
       * An array of objects containing the "Function" options.
       * The maximum limit is 10 elements in the array.
       * If the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.
       * Required when adding a new graph.
       */
      "aggregations"?: Array<(components["schemas"]["PreviewAppReportsPutRecordAggregation"] | components["schemas"]["PreviewAppReportsPutFieldAggregation"]) & (Record<string, unknown>)>;
      /**
       * An array of objects containing the "Sort by" options.
       * The maximum limit is 3 elements in the array.
       * Required when adding a new graph.
       */
      "sorts"?: Array<components["schemas"]["PreviewAppReportsPutSort"]>;
    };
    "PreviewAppReportsPutReportResult": {
      "id"?: number;
    };
    "PreviewAppReportsPutReportWithChartMode": {
      "periodicReport"?: components["schemas"]["PreviewAppReportsPutPeriodicReport"];
      /**
       * The chart type of the graph. For more information, refer to the following article:
       * [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581)
       * - **BAR**: Bar chart
       * - **COLUMN**: Column chart
       * - **PIE**: Pie chart
       * - **LINE**: Line chart
       * - **PIVOT_TABLE**: Pivot Table
       * - **TABLE**: Table
       * - **AREA**: Area chart
       * - **SPLINE**: Spline chart
       * - **SPLINE_AREA**: Spline area chart
       * Required when updating an existing graph, or creating a new graph.
       */
      "chartType": (
        "PIE"
        | "LINE"
        | "SPLINE"
        | "TABLE"
        | "PIVOT_TABLE"
        | "BAR"
        | "COLUMN"
        | "AREA"
        | "SPLINE_AREA"
      );
      /**
       * The name of the graph.
       * 1 to 64 characters can be specified.
       * When adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.
       * Required when adding a new graph.
       */
      "name"?: string;
      /**
       * The order of the graphs.
       * The graph is sorted in ascending order, starting from 0.
       * The request will fail if there are duplicate values.
       * Required when updating an existing graph, or creating a new graph.
       */
      "index": number;
      /**
       * An array of objects containing the "Group by" options.
       * The order of the objects are in the order of "Level 1", "Level 2", and "Level 3".
       * The request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.
       * Required when adding a new graph.
       */
      "groups"?: Array<components["schemas"]["PreviewAppReportsPutGroup"]>;
      /**
       * The display mode of the graph. For more information, refer to the following article:
       * [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581)
       * - **NORMAL**: Clustered graph or Non-stacked graph
       * - **STACKED**: Stacked graph
       * - **PERCENTAGE**: 100% stacked graph
       * If the **reports.{graphname}.chartType** parameter is set to **BAR** or **COLUMN**, **NORMAL** refers to "Clustered graph" display mode.
       * If the **reports.{graphname}.chartType** parameter is set to **AREA** or **SPLINE_AREA**, **NORMAL** refers to "Non-stacked graph" display mode.
       * Required when the **reports.{graphname}.chartType** parameter is set to **BAR**, **COLUMN**, **AREA**, or **SPLINE_AREA**.
       */
      "chartMode": "NORMAL" | "STACKED" | "PERCENTAGE";
      /**
       * The record's filter condition in query string format that reflects the "Filter" option.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * There are restrictions on the conditions that can be specified:
       * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
       * If this parameter is ignored for a new graph, it is the same as when "All records" is specified.
       * If this parameter is ignored for an existing graph, the filter setting will not be changed.
       * The request will fail if a deleted User, Group, or Organization is specified in the filter condition.
       */
      "filterCond"?: string;
      /**
       * An array of objects containing the "Function" options.
       * The maximum limit is 10 elements in the array.
       * If the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.
       * Required when adding a new graph.
       */
      "aggregations"?: Array<(components["schemas"]["PreviewAppReportsPutRecordAggregation"] | components["schemas"]["PreviewAppReportsPutFieldAggregation"]) & (Record<string, unknown>)>;
      /**
       * An array of objects containing the "Sort by" options.
       * The maximum limit is 3 elements in the array.
       * Required when adding a new graph.
       */
      "sorts"?: Array<components["schemas"]["PreviewAppReportsPutSort"]>;
    };
    "PreviewAppReportsPutSort": {
      /**
       * How the graph is sorted.
       * - **TOTAL**: Total
       * - **GROUP1**: Level 1
       * - **GROUP2**: Level 2
       * - **GROUP3**: Level 3
       * Required when specifying the **reports.{graphname}.sorts** parameter.
       */
      "by": "TOTAL" | "GROUP1" | "GROUP2" | "GROUP3";
      /**
       * The order of sorting.
       * - **ASC**: Ascending order
       * - **DESC**: Descending order
       * Required when specifying the **reports.{graphname}.sorts** parameter.
       */
      "order": "ASC" | "DESC";
    };
    "PreviewAppSettingsGetIconFileForm": __Type555;
    "PreviewAppSettingsGetIconPresetForm": __Type554;
    "PreviewAppSettingsGetNumberPrecision": __Type553;
    "PreviewAppSettingsGetTitleField": __Type552;
    "PreviewAppSettingsPutIconFileForm": {
      /**
       * An object containing information of uploaded icon files.
       * Required, if the `icon.type` parameter is set as `FILE`.
       */
      "file": {
        "size"?: string;
        "name"?: string;
        /**
         * The fileKey of the icon.
         * To attach a file, specify the fileKey responded when using the following API:
         * [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)
         * The maximum file size limit is 800KB.
         * Required, if the `icon.type` parameter is set as `FILE`.
         */
        "fileKey": string;
        "contentType"?: string;
      };
      /**
       * The icon type. Specify one of the following:
       * - `FILE`: An uploaded image.
       * - `PRESET`: A preset icon within Kintone.
       * Required, if the `icon` parameter will be set.
       */
      "type": "FILE" | "PRESET";
    };
    "PreviewAppSettingsPutIconPresetForm": {
      /**
       * The icon type. Specify one of the following:
       * - `FILE`: An uploaded image.
       * - `PRESET`: A preset icon within Kintone.
       * Required, if the `icon` parameter will be set.
       */
      "type": "FILE" | "PRESET";
      /**
       * The key identifier of the icon.
       * Required, if the `icon.type` parameter is set as `PRESET`.
       * Preset icons have key identifiers that can be obtained using the following API:
       * [Get General Settings](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-general-settings/)
       */
      "key": (
        "APP1"
        | "APP2"
        | "APP3"
        | "APP4"
        | "APP5"
        | "APP6"
        | "APP7"
        | "APP8"
        | "APP9"
        | "APP10"
        | "APP11"
        | "APP12"
        | "APP13"
        | "APP14"
        | "APP15"
        | "APP16"
        | "APP17"
        | "APP18"
        | "APP19"
        | "APP20"
        | "APP21"
        | "APP22"
        | "APP23"
        | "APP24"
        | "APP25"
        | "APP26"
        | "APP27"
        | "APP28"
        | "APP29"
        | "APP30"
        | "APP31"
        | "APP32"
        | "APP33"
        | "APP34"
        | "APP35"
        | "APP36"
        | "APP37"
        | "APP38"
        | "APP39"
        | "APP40"
        | "APP41"
        | "APP42"
        | "APP43"
        | "APP44"
        | "APP45"
        | "APP46"
        | "APP47"
        | "APP48"
        | "APP49"
        | "APP50"
        | "APP51"
        | "APP52"
        | "APP53"
        | "APP54"
        | "APP55"
        | "APP56"
        | "APP57"
        | "APP58"
        | "APP59"
        | "APP60"
        | "APP61"
        | "APP62"
        | "APP63"
        | "APP64"
        | "APP65"
        | "APP66"
        | "APP67"
        | "APP68"
        | "APP69"
        | "APP70"
        | "APP71"
        | "APP72"
        | "APP73"
        | "APP74"
        | "APP75"
        | "APP76"
        | "APP77"
        | "APP78"
        | "APP79"
        | "APP80"
        | "APP81"
        | "APP82"
        | "APP83"
        | "APP84"
        | "APP85"
        | "APP86"
        | "APP87"
        | "APP88"
        | "APP89"
        | "APP90"
      );
    };
    "PreviewAppSettingsPutNumberPrecision": {
      /**
       * The **Rounding** setting
       * - `HALF_EVEN`: Round to nearest even number
       * - `UP`: Round up
       * - `DOWN`: Round down
       */
      "roundingMode"?: "HALF_EVEN" | "UP" | "DOWN";
      /**
       * The **Number of Decimal Places to Round** setting.
       * Specify an integer from 0 to 10.
       */
      "decimalPlaces"?: number;
      /**
       * The **Total Number of Digits** setting.
       * Specify an integer from 1 to 30.
       */
      "digits"?: number;
    };
    "PreviewAppSettingsPutTitleField": {
      /**
       * The field code of the field used as the title of the record. Required, if `MANUAL` is set for the `titleField.selectionMode` parameter.
       */
      "code"?: string;
      /**
       * The option of **The field to be used as the record title** settings.
       * - `AUTO`: The **Set automatically** option.
       * - `MANUAL`: The **Set manually** option.
       * Required if `titleField` is specified.
       */
      "selectionMode": "AUTO" | "MANUAL";
    };
    "PreviewAppStatusGetActionForm": {
      "name"?: string;
      "executableUser"?: {
        "entities"?: Array<components["schemas"]["PreviewAppStatusGetExecutableUserEntityForm"]>;
      };
      "from"?: string;
      "to"?: string;
      "filterCond"?: string;
      "type"?: string;
    };
    "PreviewAppStatusGetAssigneeEntityForm": __Type551;
    "PreviewAppStatusGetExecutableUserEntityForm": __Type549;
    "PreviewAppStatusGetStateForm": {
      "instructions"?: string;
      "name"?: string;
      "index"?: number;
      "assignee"?: {
        "entities"?: Array<components["schemas"]["PreviewAppStatusGetAssigneeEntityForm"]>;
        "type"?: "ONE" | "ALL" | "ANY";
      };
    };
    "PreviewAppStatusPutActionForm": {
      /**
       * The Action name.
       * The maximum length is 64 characters.
       * Required, if setting the `actions` parameter.
       */
      "name": string;
      "executableUser"?: {
        "entities": Array<components["schemas"]["PreviewAppStatusPutExecutableUserEntityForm"]>;
      };
      /**
       * The Status name before taking action.
       * If you are renaming the status, specify the new name.
       * Required, if setting the `actions` parameter.
       */
      "from": string;
      /**
       * The Status name after taking action.
       * If you are renaming the status, specify the new name.
       * Required, if setting the `actions` parameter.
       */
      "to": string;
      /**
       * The branch criteria of the action, specified as a query.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/)
       * There are restrictions on the conditions that can be specified:
       * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
       * [Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)
       */
      "filterCond"?: string;
      "type"?: "PRIMARY" | "SECONDARY";
    };
    "PreviewAppStatusPutAssigneeEntityForm": {
      /**
       * The **Include affiliated departments** settings of the department.
       * - `true`: Affiliated departments are included as Assignees
       * - `false`: Affiliated departments are not included as Assignees
       * If omitted, this value is false.
       */
      "includeSubs"?: boolean;
      /**
       * An object containing user data of the Assignees.
       * Required, if setting the `entities` parameter.
       */
      "entity": {
        /**
         * The code of the Assignee.
         * To specify guest space users, add the string `guest/` before the guest's log in name.
         * If `FIELD_ENTITY` is specified for the `entity.type`, state the field code of the following fields:
         * - Created by
         * - Updated by
         * - User selection
         * - Department selection
         * - Group selection
         * If `CUSTOM_FIELD` is specified for `entity.type`, state the field code of the Custom Field.
         * For more information, refer to the following article:
         * [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219)
         * If `CREATOR` is specified for `entity.type`, ignore this parameter.
         */
        "code"?: string;
        /**
         * The entity type of the Assignee.
         * - `USER`: User
         * - `GROUP`: Group
         * - `ORGANIZATION`: Department
         * - `FIELD_ENTITY`: User/Group/Department selection field
         * - `CREATOR`: Created by field
         * - `CUSTOM_FIELD`: A Custom Field
         * For more information, refer to the following article:
         * [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219)
         * Required, for each entity stated.
         * Departments cannot be specified in guest space Apps.
         */
        "type": "USER" | "GROUP" | "ORGANIZATION" | "FIELD_ENTITY" | "CREATOR" | "CUSTOM_FIELD";
      };
    };
    "PreviewAppStatusPutExecutableUserEntityForm": {
      "includeSubs"?: boolean;
      "entity": {
        "code"?: string;
        "type": "USER" | "GROUP" | "ORGANIZATION" | "FIELD_ENTITY";
      };
    };
    /**
     * An object containing the settings of each status.
     * - To add a new status, specify a status name that does not exist.
     * - To update a status, specify the name of the status to be updated.
     * - To delete a status, omit it from `states`.
     * A new status cannot be added as the first status. To change the first status, rename the existing one.
     */
    "PreviewAppStatusPutStateForm": {
      /**
       * The assignee instructions of the status.
       * The maximum limit is 10,000 characters.
       * If ignored, the following applies:
       * - Updating an existing status: The current instructions are not changed.
       * - Adding a new status: An empty string is set.
       */
      "instructions"?: string;
      /**
       * The status name.
       * The maximum length is 64 characters.
       * Required, if stating a new status for `{status_name}`. In this case, state the same value used for `{status_name}`.
       */
      "name"?: string;
      /**
       * The display order (ascending from 0) of the Status, when listed with the other statuses. Required, if setting the `{status_name}` parameter.
       */
      "index": number;
      /**
       * An object containing data of the Assignee settings.
       */
      "assignee"?: {
        /**
         * An array listing data of the Assignees.
         * Required, if setting the `{status_name}.assignee` parameter.
         */
        "entities": Array<components["schemas"]["PreviewAppStatusPutAssigneeEntityForm"]>;
        /**
         * The Assignee List type of the Status.
         * - `ONE` : User chooses one assignee from the list to take action
         * - `ALL` : All Assignees in the list must take action
         * - `ANY` : One assignee in the list must take action
         * Required, if setting the `{status_name}.assignee` parameter.
         */
        "type": "ONE" | "ALL" | "ANY";
      };
    };
    "PreviewAppViewsGetBuiltinCalendarViewOutputForm": __Type548;
    "PreviewAppViewsGetBuiltinListViewOutputForm": __Type547;
    "PreviewAppViewsGetCalendarViewOutputForm": __Type546;
    "PreviewAppViewsGetCustomViewOutputForm": __Type545;
    "PreviewAppViewsGetListViewOutputForm": __Type544;
    "PreviewAppViewsPutCalendarViewForm": {
      /**
       * Used for Calendar Views.
       * The field to be used as the **Date Field** of the Calendar View.
       * Specify a date type field by their field code.
       * If ignored, the Updated datetime field will be set.
       */
      "date"?: string;
      /**
       * The name of the View.
       * The maximum character limit is 64.
       * Required, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.
       */
      "name"?: string;
      /**
       * The display order of the View.
       * In the list of views, specified with a number.
       * The list of views will be displayed in ascending order.
       */
      "index": number;
      /**
       * The sort order in a query format.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       */
      "sort"?: string;
      /**
       * Used for Calendar views.
       * The field to be used as the **Title Field** of the Calendar View.
       * Specify a text type field by their field code.
       * If ignored, the Record number field will be set.
       */
      "title"?: string;
      /**
       * The type of View.
       * - `LIST`: List View
       * - `CALENDAR`: Calendar View
       * - `CUSTOM`: Custom View
       */
      "type": "LIST" | "CALENDAR" | "CUSTOM";
      /**
       * The filter condition in a query format.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * There are restrictions on the conditions that can be specified:
       * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
       */
      "filterCond"?: string;
      "builtinType"?: "ASSIGNEE";
    };
    "PreviewAppViewsPutCustomViewForm": {
      /**
       * Used for Custom Views.
       * The pagination settings.
       * Specify one of the following:
       * - `true`: Enable (default)
       * - `false`: Disable
       */
      "pager"?: boolean;
      /**
       * The name of the View.
       * The maximum character limit is 64.
       * Required, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.
       */
      "name"?: string;
      /**
       * The display order of the View.
       * In the list of views, specified with a number.
       * The list of views will be displayed in ascending order.
       */
      "index": number;
      /**
       * Used for Custom Views.
       * The HTML code to set for the Custom View.
       */
      "html"?: string;
      /**
       * The sort order in a query format.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       */
      "sort"?: string;
      /**
       * The type of View.
       * - `LIST`: List View
       * - `CALENDAR`: Calendar View
       * - `CUSTOM`: Custom View
       */
      "type": "LIST" | "CALENDAR" | "CUSTOM";
      /**
       * The filter condition in a query format.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * There are restrictions on the conditions that can be specified:
       * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
       */
      "filterCond"?: string;
      /**
       * Used for Custom Views.
       * The scope of where the view is displayed.
       * If this parameter is not specified, the default is `DESKTOP`. If view settings are updated without specifying this parameter, this parameter does not change.
       * - `DESKTOP`: Display only on desktop
       * - `ANY`: Display on both desktop and mobile
       */
      "device"?: "DESKTOP" | "ANY";
      "builtinType"?: "ASSIGNEE";
    };
    "PreviewAppViewsPutListViewForm": {
      /**
       * The name of the View.
       * The maximum character limit is 64.
       * Required, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.
       */
      "name"?: string;
      /**
       * The display order of the View.
       * In the list of views, specified with a number.
       * The list of views will be displayed in ascending order.
       */
      "index": number;
      /**
       * The sort order in a query format.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       */
      "sort"?: string;
      /**
       * Used for List Views.
       * The list of fields to be displayed in the list. Specify fields by their field codes.
       * This parameter is required, if adding a new List View.
       */
      "fields"?: Array<string>;
      /**
       * The type of View.
       * - `LIST`: List View
       * - `CALENDAR`: Calendar View
       * - `CUSTOM`: Custom View
       */
      "type": "LIST" | "CALENDAR" | "CUSTOM";
      /**
       * The filter condition in a query format.
       * For more information on query formats refer to the following document:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * There are restrictions on the conditions that can be specified:
       * [Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)
       */
      "filterCond"?: string;
      "builtinType"?: "ASSIGNEE";
    };
    "PreviewAppViewsPutResult": {
      "id"?: number;
    };
    "PreviewFieldAclGetEntityRight": __Type543;
    "PreviewFieldAclGetRight": {
      "code"?: string;
      "entities"?: Array<components["schemas"]["PreviewFieldAclGetEntityRight"]>;
    };
    "PreviewFieldAclPutFieldRightEntity": __Type542;
    "PreviewFieldAclPutRight": {
      /**
       * The field code of the field to set permissions around.
       */
      "code": string;
      /**
       * An array listing the entities the permissions are granted to. List in order of priority.
       * The `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.
       */
      "entities": Array<components["schemas"]["PreviewFieldAclPutFieldRightEntity"]>;
    };
    "PreviewFormGetBultinProperties": __Type540;
    "PreviewFormGetCalcSimpleProperties": __Type539;
    "PreviewFormGetDateSimpleProperties": __Type538;
    "PreviewFormGetDatetimeSimpleProperties": __Type538;
    "PreviewFormGetDecimalSimpleProperties": __Type537;
    "PreviewFormGetEditorSimpleProperties": __Type532;
    "PreviewFormGetFileSimpleProperties": __Type525;
    "PreviewFormGetGroupSelectSimpleProperties": __Type525;
    "PreviewFormGetLabelProperties": __Type536;
    "PreviewFormGetLayoutProperties": __Type535;
    "PreviewFormGetLinkSimpleProperties": __Type534;
    "PreviewFormGetLookupSimpleProperties": __Type533;
    "PreviewFormGetMultipleLineTextSimpleProperties": __Type532;
    "PreviewFormGetMultipleSelectSimpleProperties": __Type531;
    "PreviewFormGetOrganizationSelectSimpleProperties": __Type525;
    "PreviewFormGetReferenceTableLayoutProperties": __Type530;
    "PreviewFormGetSingleLineTextSimpleProperties": __Type529;
    "PreviewFormGetSingleSelectSimpleProperties": __Type528;
    "PreviewFormGetSpacerProperties": __Type527;
    "PreviewFormGetSubTableLayoutProperties": {
      "noLabel"?: boolean;
      "code"?: string;
      "label"?: string;
      "fields"?: __Container5;
      "type"?: (
        "LABEL"
        | "SPACER"
        | "HR"
        | "CREATED_TIME"
        | "CREATOR"
        | "DATE"
        | "DATETIME"
        | "NUMBER"
        | "CALC"
        | "RICH_TEXT"
        | "FILE"
        | "UPDATED_TIME"
        | "MODIFIER"
        | "CHECK_BOX"
        | "MULTI_LINE_TEXT"
        | "MULTI_SELECT"
        | "RECORD_NUMBER"
        | "RADIO_BUTTON"
        | "SINGLE_LINE_TEXT"
        | "DROP_DOWN"
        | "SUBTABLE"
        | "TIME"
        | "USER_SELECT"
        | "ORGANIZATION_SELECT"
        | "GROUP_SELECT"
        | "REFERENCE_TABLE"
        | "LINK"
      );
    };
    "PreviewFormGetTimeSimpleProperties": __Type526;
    "PreviewFormGetUserSelectSimpleProperties": __Type525;
    "PreviewRecordAclGetEntityRight": __Type524;
    "PreviewRecordAclGetRight": {
      "entities"?: Array<components["schemas"]["PreviewRecordAclGetEntityRight"]>;
      "filterCond"?: string;
    };
    "PreviewRecordAclPutEntityRightForm": __Type522;
    "PreviewRecordAclPutRightForm": {
      /**
       * An array listing the entities the permissions are granted to. List in order of priority.
       * The "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.
       */
      "entities": Array<components["schemas"]["PreviewRecordAclPutEntityRightForm"]>;
      /**
       * The filter condition in a query format.
       * For more information on query formats refer to the following article:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * For more information on the limitations regarding filter conditions, refer to the following section:
       * Limitations
       * If this parameter is ignored, the filter condition will be "All records".
       */
      "filterCond"?: string;
    };
    /**
     * Radio button
     */
    "RadioButtonSimpleValue": {
      "type": "RADIO_BUTTON";
      "value"?: string;
    };
    /**
     * Record ID
     */
    "RawRecordIdSimpleValue": {
      "type": "__ID__";
      "value"?: string;
    };
    "RecordAclGetEntityRight": __Type524;
    "RecordAclGetRight": {
      "entities"?: Array<components["schemas"]["RecordAclGetEntityRight"]>;
      "filterCond"?: string;
    };
    "RecordAclPutEntityRightForm": __Type522;
    "RecordAclPutRightForm": {
      /**
       * An array listing the entities the permissions are granted to. List in order of priority.
       * The "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.
       */
      "entities": Array<components["schemas"]["RecordAclPutEntityRightForm"]>;
      /**
       * The filter condition in a query format.
       * For more information on query formats refer to the following article:
       * [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)
       * For more information on the limitations regarding filter conditions, refer to the following section:
       * Limitations
       * If this parameter is ignored, the filter condition will be "All records".
       */
      "filterCond"?: string;
    };
    "RecordCommentPostMentionForm": {
      /**
       * The code of the user, group or organization that will be mentioned.
       * The maximum number of mentions is 10.
       * Mentioned users will be displayed at the start of the comment text when the API succeeds.
       * When specifying a guest user as the recipient, the `code` parameter must include the prefix `guest/` followed by the login email address.
       */
      "code": string;
      /**
       * The type of the mentioned target.
       * - `USER`: User
       * - `GROUP`: Group
       * - `ORGANIZATION`: Department
       */
      "type": "USER" | "ORGANIZATION" | "GROUP";
    };
    "RecordCommentsGetCommentOutputForm": {
      "createdAt"?: string;
      "creator"?: __Type46;
      "mentions"?: Array<components["schemas"]["RecordCommentsGetMentionOutputForm"]>;
      "id"?: number;
      "text"?: string;
    };
    "RecordCommentsGetMentionOutputForm": {
      "code"?: string;
      "type"?: "USER" | "ORGANIZATION" | "GROUP";
    };
    /**
     * Record number
     */
    "RecordIdSimpleValue": {
      "type": "RECORD_NUMBER";
      "value"?: string;
    };
    "RecordObject": (
      components["schemas"]["CalcSimpleValue"]
      | components["schemas"]["CategorySimpleValue"]
      | components["schemas"]["CheckBoxSimpleValue"]
      | components["schemas"]["CreatedTimeSimpleValue"]
      | components["schemas"]["CreatorSimpleValue"]
      | components["schemas"]["DateSimpleValue"]
      | components["schemas"]["DatetimeSimpleValue"]
      | components["schemas"]["DecimalSimpleValue"]
      | components["schemas"]["EditorSimpleValue"]
      | components["schemas"]["FileSimpleValue"]
      | components["schemas"]["GroupSelectSimpleValue"]
      | components["schemas"]["LinkSimpleValue"]
      | components["schemas"]["ModifiedAtSimpleValue"]
      | components["schemas"]["ModifierSimpleValue"]
      | components["schemas"]["MultipleLineTextSimpleValue"]
      | components["schemas"]["MultipleSelectSimpleValue"]
      | components["schemas"]["OrganizationSelectSimpleValue"]
      | components["schemas"]["RadioButtonSimpleValue"]
      | components["schemas"]["RawRecordIdSimpleValue"]
      | components["schemas"]["RecordIdSimpleValue"]
      | components["schemas"]["RevisionSimpleValue"]
      | components["schemas"]["SimpleTableValue"]
      | components["schemas"]["SingleLineTextSimpleValue"]
      | components["schemas"]["SingleSelectSimpleValue"]
      | components["schemas"]["StatusAssigneeSimpleValue"]
      | components["schemas"]["StatusSimpleValue"]
      | components["schemas"]["TimeSimpleValue"]
      | components["schemas"]["UserSelectSimpleValue"]
    );
    "RecordPutUpdateKey": {
      /**
       * The field code of the unique key.
       * Required, if _updateKey_ will be specified.
       */
      "field": string;
      /**
       * The value of the unique key.
       * Required, if _updateKey_ will be specified.
       */
      "value": string;
    };
    "RecordsAclEvaluateGetField": {
      "viewable"?: boolean;
      "editable"?: boolean;
    };
    "RecordsAclEvaluateGetRight": {
      "record"?: {
        "viewable"?: boolean;
        "editable"?: boolean;
        "deletable"?: boolean;
      };
      "id"?: number;
      "fields"?: Record<string, components["schemas"]["RecordsAclEvaluateGetField"]>;
    };
    "RecordsPutRecordBean": __Type519;
    "RecordsPutRecordForm": {
      "updateKey"?: components["schemas"]["RecordsPutUpdateKey"];
      /**
       * Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the following article:
       * [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/)
       */
      "record"?: Record<string, components["schemas"]["RecordWritableObject"]>;
      /**
       * The Record ID of the record to be updated. Required, if `updateKey` will not be specified.
       * If `upsert` is set to `true`:
       * - If the record exists, the record will be updated
       * - If the record does not exist, it will be added as a new record. The specified ID will be ignored, and a new ID will be set to the new record.
       */
      "id"?: number;
      /**
       * The expected revision number. If the value does not match, an error will occur and all records will not be updated. If the value is not specified or is -1, the revision number will not be checked.
       */
      "revision"?: number;
    };
    /**
     * The unique key of the record to be updated. Required, if `id` will not be specified.
     * Fields that can be specified:
     * - Text fields, with the **Prohibit duplicate values** option turned on
     * - Number fields, with the **Prohibit duplicate values** option turned on
     * If `upsert` is set to `true`:
     * - If the record exists, the record will be updated
     * - If the record does not exist, it will be added as a new record
     */
    "RecordsPutUpdateKey": {
      /**
       * The field code of the unique key. Required, if `updateKey` will be specified.
       */
      "field": string;
      /**
       * The value of the unique key. Required, if `updateKey` will be specified.
       */
      "value": string;
    };
    "RecordsPutUpsertRecordBean": __Type520;
    "RecordsStatusPutRecordsStatusPutFormRecord": {
      /**
       * The Action name of the action to run.
       * If the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the following article:
       * [Configuring System Language](https://us.kintone.help/general/en/id/020114)
       */
      "action": string;
      /**
       * The Record ID.
       */
      "id": number;
      /**
       * The next Assignee. Specify the Assignee's log in name.
       */
      "assignee"?: string;
      /**
       * The revision number of the record before updating the status.
       * If the specified revision is not the latest revision, the request will result in an error.
       * The revision will not be checked if this parameter is ignored, or -1 is specified.
       */
      "revision"?: number;
    };
    "RecordsStatusPutRecordsStatusPutOutputFormRecord": __Type519;
    /**
     * The value of a single field when writing a record.
     * 
     * **Always an object with a `value` property, never a bare value.**
     * 
     * ```
     * correct: { "fieldCode": { "value": "ABC" } }
     * wrong:   { "fieldCode": "ABC" }
     * ```
     * 
     * Sending a bare value returns HTTP 400. `type` is optional; when omitted, the App's field settings are used.
     * 
     * The shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:
     * 
     * | Field type | shape of `value` |
     * |---|---|
     * | Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |
     * | Check box, Multi-choice | array of strings, each matching one of the App's choices exactly |
     * | User selection, Department selection, Group selection | array of `{ "code": "..." }` |
     * | Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |
     * | Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |
     * 
     * To clear a field, send an empty string for the text-like types, or an empty array for the array types.
     * 
     * **A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.
     * 
     * **Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.
     */
    "RecordWritableObject": (
      {
        "type"?: "CHECK_BOX";
        "value": Array<string>;
      }
      | {
        "type"?: "DATE";
        "value"?: (string) | null;
      }
      | {
        "type"?: "DATETIME";
        "value"?: (string) | null;
      }
      | {
        "type"?: "NUMBER";
        "value"?: string;
      }
      | {
        "type"?: "RICH_TEXT";
        "value"?: string;
      }
      | {
        "type"?: "FILE";
        "value": Array<components["schemas"]["SingleFileSimpleValue"]>;
      }
      | {
        "type"?: "GROUP_SELECT";
        "value": Array<components["schemas"]["GroupEntitySimpleValue"]>;
      }
      | {
        "type"?: "LINK";
        "value"?: string;
      }
      | {
        "type"?: "MULTI_LINE_TEXT";
        "value"?: string;
      }
      | {
        "type"?: "MULTI_SELECT";
        "value": Array<string>;
      }
      | {
        "type"?: "ORGANIZATION_SELECT";
        "value": Array<components["schemas"]["OrganizationEntitySimpleValue"]>;
      }
      | {
        "type"?: "RADIO_BUTTON";
        "value"?: string;
      }
      | {
        "type"?: "SUBTABLE";
        "value"?: __Container6;
      }
      | {
        "type"?: "SINGLE_LINE_TEXT";
        "value"?: string;
      }
      | {
        "type"?: "DROP_DOWN";
        "value"?: (string) | null;
      }
      | {
        "type"?: "TIME";
        "value"?: (string) | null;
      }
      | {
        "type"?: "USER_SELECT";
        "value": Array<components["schemas"]["UserEntitySimpleValue"]>;
      }
    );
    /**
     * Revision
     */
    "RevisionSimpleValue": {
      "type": "__REVISION__";
      "value"?: string;
    };
    "SearchPostField": {
      "code"?: string;
      "label"?: string;
    };
    "SearchPostHit": {
      "messageComment"?: {
        "createdAt"?: string;
        "creator"?: __Type46;
        "recipient"?: __Type46;
        "commentId"?: string;
      };
      "attachment"?: {
        "createdAt"?: (string) | null;
        "creator"?: ({
          "code"?: string;
          "name"?: string;
        }) | null;
        "name"?: string;
        "fileKey"?: string;
        "attachedTo"?: "RECORD" | "SPACE" | "THREAD" | "THREAD_COMMENT" | "PEOPLE_COMMENT" | "MESSAGE_COMMENT";
      };
      "snippets"?: Array<string>;
      "record"?: {
        "recordId"?: string;
        "spaceName"?: (string) | null;
        "recordTitle"?: string;
        "createdAt"?: (string) | null;
        "spaceId"?: (string) | null;
        "creator"?: ({
          "code"?: string;
          "name"?: string;
        }) | null;
        "matchedFields"?: Array<components["schemas"]["SearchPostField"]>;
        "appName"?: string;
        "appId"?: string;
      };
      "threadComment"?: {
        "spaceName"?: string;
        "threadId"?: string;
        "spaceId"?: string;
        "createdAt"?: string;
        "creator"?: __Type46;
        "replyId"?: (string) | null;
        "commentId"?: string;
        "threadName"?: string;
      };
      "peopleComment"?: {
        "owner"?: __Type46;
        "createdAt"?: string;
        "creator"?: __Type46;
        "replyId"?: (string) | null;
        "commentId"?: string;
      };
      "recordComment"?: {
        "recordId"?: string;
        "spaceName"?: (string) | null;
        "recordTitle"?: string;
        "createdAt"?: string;
        "spaceId"?: (string) | null;
        "creator"?: __Type46;
        "appName"?: string;
        "appId"?: string;
        "commentId"?: string;
      };
      "thread"?: {
        "spaceName"?: string;
        "threadId"?: string;
        "spaceId"?: string;
        "createdAt"?: string;
        "creator"?: __Type46;
        "threadName"?: string;
      };
      "type"?: (
        "RECORD"
        | "RECORD_COMMENT"
        | "SPACE"
        | "THREAD"
        | "THREAD_COMMENT"
        | "PEOPLE_COMMENT"
        | "MESSAGE_COMMENT"
        | "ATTACHMENT"
      );
      "url"?: string;
      "space"?: {
        "spaceName"?: string;
        "spaceId"?: string;
        "createdAt"?: string;
        "creator"?: __Type46;
      };
    };
    "SearchPostQueryForm": {
      /**
       * An array of keywords.
       * Specify between 1 and 20 keywords.
       * Each keyword must be between 1 and 50 characters.
       * The maximum limit is 20 keywords across the entire `query`. The request will fail if this limit is exceeded.
       */
      "keywords": Array<string>;
      /**
       * How the search condition is evaluated.
       * Specify one of the following values:
       * - `AND`: Returns data that contains all keywords.
       * - `OR`: Returns data that contains any of the keywords.
       * - `NOT`: Returns data that does not contain the keywords.
       * The search result will be empty if `query` contains no conditions that use `AND` or `OR`.
       */
      "operator": "AND" | "OR" | "NOT";
    };
    "SearchPostScopeForm": {
      /**
       * The log in names of users.
       * The maximum limit is 20 log in names.
       * If `scopes[].scope` is `PEOPLE` or `MESSAGE`, specify the log in names of People owners or Message partners. This limits the search scope to those People or Messages. If ignored, all People or all Messages are searched.
       * This parameter cannot be specified if `scopes[].scope` is `APP` or `SPACE`.
       */
      "codes"?: Array<string>;
      /**
       * The type of search scope.
       * Specify one of the following values:
       * - `APP`: Apps
       * - `SPACE`: Spaces
       * - `PEOPLE`: People
       * - `MESSAGE`: Messages
       * Required if `scopes` is specified.
       */
      "scope": "SPACE" | "APP" | "PEOPLE" | "MESSAGE";
      /**
       * The App IDs or Space IDs.
       * The maximum limit is 20 IDs.
       * If `scopes[].scope` is `APP` or `SPACE`, specify App IDs or Space IDs to limit the search scope to those Apps or Spaces. If ignored, all Apps or all Spaces are searched.
       * This parameter cannot be specified if `scopes[].scope` is `PEOPLE` or `MESSAGE`.
       */
      "ids"?: Array<number>;
    };
    "SimpleRowValue": {
      "id"?: string;
      "value"?: __Container7;
    };
    /**
     * One row of a table when writing a record.
     * 
     * Include the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.
     * 
     * `value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.
     */
    "SimpleRowWritableValue": {
      "id"?: string;
      "value"?: __Container8;
    };
    /**
     * Table
     */
    "SimpleTableValue": {
      "type": "SUBTABLE";
      "value"?: __Container9;
    };
    "SingleFileSimpleValue": __Type518;
    /**
     * Text
     */
    "SingleLineTextSimpleValue": {
      "type": "SINGLE_LINE_TEXT";
      "value"?: string;
    };
    /**
     * Drop-down
     */
    "SingleSelectSimpleValue": {
      "type": "DROP_DOWN";
      "value"?: (string) | null;
    };
    "SpaceGetAttachedApp": {
      "threadId"?: string;
      "createdAt"?: string;
      "creator"?: __Type46;
      "code"?: string;
      "modifiedAt"?: string;
      "appId"?: string;
      "modifier"?: __Type46;
      "name"?: string;
      "description"?: string;
    };
    "SpaceMembersGetGroupBean": {
      "isAdmin"?: boolean;
      "entity"?: __Type517;
    };
    "SpaceMembersGetOrganizationBean": {
      "isAdmin"?: boolean;
      "includeSubs"?: boolean;
      "entity"?: __Type517;
    };
    "SpaceMembersGetUserBean": {
      "isImplicit"?: boolean;
      "isAdmin"?: boolean;
      "entity"?: __Type517;
    };
    "SpaceMembersPutMemberForm": {
      /**
       * The Space Administration settings of the user.
       * - `true`: The member will be the Administrator of the Space.
       * - `false`: The member will not be the Administrator of the Space.
       * At least 1 Space Administrator is required to be set in the API call.
       * If ignored, this value is false.
       */
      "isAdmin"?: boolean;
      /**
       * The "Include Affiliated Departments" settings of the department.
       * - `true`: Affiliated departments will be included.
       * - `false`: Affiliated departments will not be included.
       * If ignored, this value is false.
       */
      "includeSubs"?: boolean;
      /**
       * The entity information of the Space member.
       * Guest users cannot be specified.
       */
      "entity": __Type516;
    };
    "SpacesStatisticsGetSpaceForm": {
      "createdAt"?: string;
      "creator"?: __Type46;
      "isGuest"?: boolean;
      "modifiedAt"?: string;
      "memberCount"?: number;
      "modifier"?: __Type46;
      "name"?: string;
      "id"?: number;
      "isPrivate"?: boolean;
      "administratorCount"?: number;
    };
    "SpaceThreadCommentPostFileForm": {
      /**
       * A width can be specified if the attachment file is an image.
       * The minimum is 100, and the maximum is 750.
       * If this parameter is ignored, the original width will be set (this width is the same size as the size when "Original" is chosen when adding an image to a thread via GUI). This parameter is ignored if the file is not an image.
       */
      "width"?: string;
      /**
       * The fileKey of the attachment file.
       * fileKeys can be found from the response of the Upload File API. For more information, refer to the following article:
       * [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)
       */
      "fileKey": string;
    };
    "SpaceThreadCommentPostMentionForm": {
      /**
       * The code of the user, group or department that will be mentioned.
       * The maximum number of mentions is 10.
       * The mentioned users will be placed in front of the comment text in the output.
       */
      "code": string;
      /**
       * The entity type of the mentioned target.
       * - **USER**: User
       * - **GROUP**: Group
       * - **ORGANIZATION**: Department
       */
      "type": "USER" | "ORGANIZATION" | "GROUP";
    };
    /**
     * Assignee (Assignee of the process management status)
     */
    "StatusAssigneeSimpleValue": {
      "type": "STATUS_ASSIGNEE";
      "value": Array<components["schemas"]["UserEntitySimpleValue"]>;
    };
    /**
     * Status (Process management status)
     */
    "StatusSimpleValue": {
      "type": "STATUS";
      "value"?: string;
    };
    "TemplateSpacePostMemberForm": {
      /**
       * The Space Administration settings of the user.
       * - `true`: The member will be the Administrator of the Space.
       * - `false`: The member will not be the Administrator of the Space.
       * At least 1 Space Administrator is required to be set in the API call.
       * If ignored, this value is `false`.
       */
      "isAdmin"?: boolean;
      /**
       * The "**Include Affiliated Departments**" settings of the department.
       * - `true`: Affiliated departments will be included.
       * - `false`: Affiliated departments will not be included.
       * If ignored, this value is `false`.
       */
      "includeSubs"?: boolean;
      /**
       * The entity information of the Space member.
       * Guest users cannot be specified.
       */
      "entity": __Type516;
    };
    /**
     * Time
     */
    "TimeSimpleValue": {
      "type": "TIME";
      "value"?: (string) | null;
    };
    "UserEntitySimpleValue": __Type515;
    /**
     * User selection
     */
    "UserSelectSimpleValue": {
      "type": "USER_SELECT";
      "value": Array<components["schemas"]["UserEntitySimpleValue"]>;
    };
  };
  responses: {
    /**
     * Error response. When a request fails, an HTTP status code other than 2xx is returned together with an error object containing id / code / message.
     */
    "Error": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["KintoneError"];
      };
    };
  };
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/k/guest/{guestSpaceId}/v1/app.json": {
    parameters: __EmptyParameters;
    /**
     * Get app (guest space)
     * Gets general information of an App, including the name, description, related Space, creator and updater information.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type499;
        header?: never;
        cookie?: never;
      };
      responses: __Type498;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get app acl (guest space)
     * Gets the App permissions of an App.
     */
    get: {
      parameters: __Type514;
      responses: __Type494;
    };
    /**
     * Put app acl (guest space)
     * Updates the App permissions of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type490;
      responses: __Type487;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/actions.json": {
    parameters: __EmptyParameters;
    /**
     * Get app actions (guest space)
     * Gets the Action settings of the App.
     */
    get: {
      parameters: __Type513;
      responses: __Type486;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/adminNotes.json": {
    parameters: __EmptyParameters;
    /**
     * Get app admin notes (guest space)
     * Gets notes for app administrator and their settings.
     */
    get: {
      parameters: __Type512;
      responses: __Type482;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/customize.json": {
    parameters: __EmptyParameters;
    /**
     * Get app customize (guest space)
     * Gets the JavaScript and CSS Customization settings of an App.
     */
    get: {
      parameters: __Type511;
      responses: __Type478;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/form/fields.json": {
    parameters: __EmptyParameters;
    /**
     * Get app form fields (guest space)
     * Gets the list of fields and field settings of an App.
     */
    get: {
      parameters: __Type503;
      responses: __Type473;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/form/layout.json": {
    parameters: __EmptyParameters;
    /**
     * Get app form layout (guest space)
     * Gets the field layout info of a form in an App.
     */
    get: {
      parameters: __Type504;
      responses: __Type469;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/move.json": {
    parameters: __EmptyParameters;
    /**
     * Post app move (guest space)
     * Changes the Space where an App belongs to.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type465;
      responses: __Type462;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/notifications/general.json": {
    parameters: __EmptyParameters;
    /**
     * Get app notifications general (guest space)
     * Gets the General Notification settings of the App.
     */
    get: {
      parameters: __Type504;
      responses: __Type461;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/notifications/perRecord.json": {
    parameters: __EmptyParameters;
    /**
     * Get app notifications per record (guest space)
     * Gets the Per Record Notification settings of the App.
     */
    get: {
      parameters: __Type510;
      responses: __Type457;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/notifications/reminder.json": {
    parameters: __EmptyParameters;
    /**
     * Get app notifications reminder (guest space)
     * Gets the Reminder Notification settings of the App.
     */
    get: {
      parameters: __Type509;
      responses: __Type453;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/plugins.json": {
    parameters: __EmptyParameters;
    /**
     * Get app plugins (guest space)
     * Gets the list of Plug-ins added to an App.
     */
    get: {
      parameters: __Type508;
      responses: __Type449;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/reports.json": {
    parameters: __EmptyParameters;
    /**
     * Get app reports (guest space)
     * Gets the Graph settings of the App.
     */
    get: {
      parameters: __Type503;
      responses: __Type445;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/settings.json": {
    parameters: __EmptyParameters;
    /**
     * Get app settings (guest space)
     * Gets the description, name, icon, revision and color theme of an App.
     */
    get: {
      parameters: __Type507;
      responses: __Type441;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/status.json": {
    parameters: __EmptyParameters;
    /**
     * Get app status (guest space)
     * Gets the process management settings of an App.
     */
    get: {
      parameters: __Type506;
      responses: __Type437;
    };
  };
  "/k/guest/{guestSpaceId}/v1/app/views.json": {
    parameters: __EmptyParameters;
    /**
     * Get app views (guest space)
     * Gets the View settings of an App.
     */
    get: {
      parameters: __Type505;
      responses: __Type433;
    };
  };
  "/k/guest/{guestSpaceId}/v1/apps.json": {
    parameters: __EmptyParameters;
    /**
     * Get apps (guest space)
     * Gets general information of multiple Apps, including the name, description, related Space, creator and updater information.
     */
    get: {
      parameters: {
        path: __Type500;
        query?: __Type429;
        header?: never;
        cookie?: never;
      };
      responses: __Type428;
    };
  };
  "/k/guest/{guestSpaceId}/v1/apps/statistics.json": {
    parameters: __EmptyParameters;
    /**
     * Get apps statistics (guest space)
     */
    get: {
      parameters: __Type502;
      responses: __Type424;
    };
  };
  "/k/guest/{guestSpaceId}/v1/bulkRequest.json": {
    parameters: __EmptyParameters;
    /**
     * Post bulk request (guest space)
     * Runs multiple API requests sequentially to multiple Apps.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type420;
      responses: __Type417;
    };
  };
  "/k/guest/{guestSpaceId}/v1/field/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get field acl (guest space)
     * Gets the Field permission settings of an App.
     */
    get: {
      parameters: __Type504;
      responses: __Type413;
    };
    /**
     * Put field acl (guest space)
     * Updates the Field permission settings of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type409;
      responses: __Type406;
    };
  };
  "/k/guest/{guestSpaceId}/v1/file.json": {
    parameters: __EmptyParameters;
    /**
     * Download file (guest space)
     * Downloads files from an attachment field in an app.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type405;
        header?: never;
        cookie?: never;
      };
      responses: __Type404;
    };
    /**
     * Upload file (guest space)
     * Uploads a file to Kintone.
     */
    post: {
      parameters: __Type501;
      requestBody: {
        content: {
          "multipart/form-data": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
        };
      };
      responses: __Type402;
    };
  };
  "/k/guest/{guestSpaceId}/v1/form.json": {
    parameters: __EmptyParameters;
    /**
     * Get form (guest space)
     * Retrieves the form details of an app.
     */
    get: {
      parameters: __Type504;
      responses: __Type399;
    };
  };
  "/k/guest/{guestSpaceId}/v1/guests.json": {
    parameters: __EmptyParameters;
    /**
     * Delete guests (guest space)
     * Deletes a Guest user from Kintone.
     */
    delete: {
      parameters: __Type501;
      requestBody: __Type395;
      responses: __Type392;
    };
    /**
     * Post guests (guest space)
     * Adds Guest users to Kintone.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type391;
      responses: __Type388;
    };
  };
  "/k/guest/{guestSpaceId}/v1/plugin.json": {
    parameters: __EmptyParameters;
    /**
     * Uninstall plugin (guest space)
     * Uninstalls a plug-in from the Kintone environment.
     */
    delete: {
      parameters: __Type501;
      requestBody: __Type387;
      responses: __Type384;
    };
    /**
     * Install plugin (guest space)
     * Imports a plug-in into Kintone.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type383;
      responses: __Type380;
    };
    /**
     * Put plugin (guest space)
     * Updates an imported plug-in in Kintone.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type379;
      responses: __Type376;
    };
  };
  "/k/guest/{guestSpaceId}/v1/plugin/apps.json": {
    parameters: __EmptyParameters;
    /**
     * Get plugin apps (guest space)
     * Gets Apps that have the specified plug-In added.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type372;
        header?: never;
        cookie?: never;
      };
      responses: __Type371;
    };
  };
  "/k/guest/{guestSpaceId}/v1/plugins.json": {
    parameters: __EmptyParameters;
    /**
     * Get plugins (guest space)
     * Gets the list of plug-ins imported into Kintone.
     */
    get: {
      parameters: {
        path: __Type500;
        query?: __Type367;
        header?: never;
        cookie?: never;
      };
      responses: __Type366;
    };
  };
  "/k/guest/{guestSpaceId}/v1/plugins/required.json": {
    parameters: __EmptyParameters;
    /**
     * Get plugins required (guest space)
     * Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.
     */
    get: {
      parameters: {
        path: __Type500;
        query?: __Type362;
        header?: never;
        cookie?: never;
      };
      responses: __Type361;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app.json": {
    parameters: __EmptyParameters;
    /**
     * Post preview app (guest space)
     * Creates a preview App.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type357;
      responses: __Type354;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app acl (guest space)
     * Gets the App permissions of an App.
     */
    get: {
      parameters: __Type514;
      responses: __Type348;
    };
    /**
     * Put preview app acl (guest space)
     * Updates the App permissions of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type344;
      responses: __Type341;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/actions.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app actions (guest space)
     * Gets the Action settings of the App.
     */
    get: {
      parameters: __Type513;
      responses: __Type338;
    };
    /**
     * Put preview app actions (guest space)
     * Updates the Action settings of the App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type334;
      responses: __Type331;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/adminNotes.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app admin notes (guest space)
     * Gets notes for app administrator and their settings.
     */
    get: {
      parameters: __Type512;
      responses: __Type325;
    };
    /**
     * Put preview app admin notes (guest space)
     * Update the notes for App administrators and their settings.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type321;
      responses: __Type318;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/customize.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app customize (guest space)
     * Gets the JavaScript and CSS Customization settings of an App.
     */
    get: {
      parameters: __Type511;
      responses: __Type315;
    };
    /**
     * Put preview app customize (guest space)
     * Updates the JavaScript and CSS Customization settings of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type310;
      responses: __Type305;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/deploy.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app deploy (guest space)
     * Gets the deployment status of the App settings for multiple Apps.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type304;
        header?: never;
        cookie?: never;
      };
      responses: __Type303;
    };
    /**
     * Deploy app (guest space)
     * Updates the settings of a pre-live App to the live App.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type299;
      responses: __Type296;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json": {
    parameters: __EmptyParameters;
    /**
     * Delete preview app form fields (guest space)
     * Deletes fields from a form of an App.
     */
    delete: {
      parameters: __Type501;
      requestBody: __Type295;
      responses: __Type292;
    };
    /**
     * Get preview app form fields (guest space)
     * Gets the list of fields and field settings of an App.
     */
    get: {
      parameters: __Type503;
      responses: __Type291;
    };
    /**
     * Post preview app form fields (guest space)
     * Adds fields to a form of an App.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type287;
      responses: __Type284;
    };
    /**
     * Put preview app form fields (guest space)
     * Updates the field settings of fields in a form of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type283;
      responses: __Type280;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/form/layout.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app form layout (guest space)
     * Gets the field layout info of a form in an App.
     */
    get: {
      parameters: __Type504;
      responses: __Type279;
    };
    /**
     * Put preview app form layout (guest space)
     * Updates the field layout info of a form in an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type275;
      responses: __Type272;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/notifications/general.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app notifications general (guest space)
     * Gets the General Notification settings of the App.
     */
    get: {
      parameters: __Type504;
      responses: __Type271;
    };
    /**
     * Put preview app notifications general (guest space)
     * Updates the General Notification settings of the App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type267;
      responses: __Type264;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/notifications/perRecord.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app notifications per record (guest space)
     * Gets the Per Record Notification settings of the App.
     */
    get: {
      parameters: __Type510;
      responses: __Type261;
    };
    /**
     * Put preview app notifications per record (guest space)
     * Updates the Per Record Notification settings of the App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type257;
      responses: __Type254;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/notifications/reminder.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app notifications reminder (guest space)
     * Gets the Reminder Notification settings of the App.
     */
    get: {
      parameters: __Type509;
      responses: __Type251;
    };
    /**
     * Put preview app notifications reminder (guest space)
     * Updates the Reminder Notification settings of the App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type247;
      responses: __Type244;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/plugins.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app plugins (guest space)
     * Gets the list of Plug-ins added to an App.
     */
    get: {
      parameters: __Type508;
      responses: __Type241;
    };
    /**
     * Post preview app plugins (guest space)
     * Adds Plug-ins to an App.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type237;
      responses: __Type234;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/reports.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app reports (guest space)
     * Gets the Graph settings of the App.
     */
    get: {
      parameters: __Type503;
      responses: __Type233;
    };
    /**
     * Put preview app reports (guest space)
     * Updates the Graph settings of the App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type229;
      responses: __Type226;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/settings.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app settings (guest space)
     * Gets the description, name, icon, revision and color theme of an App.
     */
    get: {
      parameters: __Type507;
      responses: __Type220;
    };
    /**
     * Put preview app settings (guest space)
     * Updates the description, name, icon, revision and color theme of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type216;
      responses: __Type213;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/status.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app status (guest space)
     * Gets the process management settings of an App.
     */
    get: {
      parameters: __Type506;
      responses: __Type210;
    };
    /**
     * Put preview app status (guest space)
     * Updates the process management settings of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type206;
      responses: __Type203;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/app/views.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app views (guest space)
     * Gets the View settings of an App.
     */
    get: {
      parameters: __Type505;
      responses: __Type200;
    };
    /**
     * Put preview app views (guest space)
     * Updates the View settings of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type196;
      responses: __Type193;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/field/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview field acl (guest space)
     * Gets the Field permission settings of an App.
     */
    get: {
      parameters: __Type504;
      responses: __Type189;
    };
    /**
     * Put preview field acl (guest space)
     * Updates the Field permission settings of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type185;
      responses: __Type182;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/form.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview form (guest space)
     * Retrieves the form details of an app.
     */
    get: {
      parameters: __Type504;
      responses: __Type179;
    };
  };
  "/k/guest/{guestSpaceId}/v1/preview/record/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview record acl (guest space)
     * Gets the Record permission settings of an App.
     */
    get: {
      parameters: __Type503;
      responses: __Type175;
    };
    /**
     * Put preview record acl (guest space)
     * Updates the Record permission settings of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type171;
      responses: __Type168;
    };
  };
  "/k/guest/{guestSpaceId}/v1/record.json": {
    parameters: __EmptyParameters;
    /**
     * Get record (guest space)
     * Retrieves details of 1 record from an App by specifying the App ID and Record ID.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type167;
        header?: never;
        cookie?: never;
      };
      responses: __Type166;
    };
    /**
     * Post record (guest space)
     * Adds 1 record to an App.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type162;
      responses: __Type159;
    };
    /**
     * Put record (guest space)
     * Updates details of 1 record in an App by specifying its record number, or a different unique key.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type155;
      responses: __Type152;
    };
  };
  "/k/guest/{guestSpaceId}/v1/record/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get record acl (guest space)
     * Gets the Record permission settings of an App.
     */
    get: {
      parameters: __Type503;
      responses: __Type147;
    };
    /**
     * Put record acl (guest space)
     * Updates the Record permission settings of an App.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type143;
      responses: __Type140;
    };
  };
  "/k/guest/{guestSpaceId}/v1/record/assignees.json": {
    parameters: __EmptyParameters;
    /**
     * Put record assignees (guest space)
     * Updates the Assignees of a Record status, that was set with the Process Management feature.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type139;
      responses: __Type136;
    };
  };
  "/k/guest/{guestSpaceId}/v1/record/comment.json": {
    parameters: __EmptyParameters;
    /**
     * Delete record comment (guest space)
     * Delete a comment in a record in an app.
     */
    delete: {
      parameters: __Type501;
      requestBody: __Type135;
      responses: __Type132;
    };
    /**
     * Post record comment (guest space)
     * Add a comment to a record in an App.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type131;
      responses: __Type127;
    };
  };
  "/k/guest/{guestSpaceId}/v1/record/comments.json": {
    parameters: __EmptyParameters;
    /**
     * Get record comments (guest space)
     * Retrieves multiple comments from a record in an app.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type124;
        header?: never;
        cookie?: never;
      };
      responses: __Type123;
    };
  };
  "/k/guest/{guestSpaceId}/v1/record/status.json": {
    parameters: __EmptyParameters;
    /**
     * Put record status (guest space)
     * Updates the Status of a record of an App, that was set with the Process Management feature.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type119;
      responses: __Type116;
    };
  };
  "/k/guest/{guestSpaceId}/v1/records.json": {
    parameters: __EmptyParameters;
    /**
     * Delete records (guest space)
     * Deletes multiple records in an app.
     */
    delete: {
      parameters: __Type501;
      requestBody: __Type113;
      responses: __Type110;
    };
    /**
     * Get records (guest space)
     * Retrieves details of multiple records from an App by specifying the App ID and a query string.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type109;
        header?: never;
        cookie?: never;
      };
      responses: __Type108;
    };
    /**
     * Post records (guest space)
     * Adds multiple records to an App.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type104;
      responses: __Type101;
    };
    /**
     * Put records (guest space)
     * Updates details of multiple records in an App, by specifying their record numbers, or their unique keys.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type97;
      responses: __Type94;
    };
  };
  "/k/guest/{guestSpaceId}/v1/records/acl/evaluate.json": {
    parameters: __EmptyParameters;
    /**
     * Get records acl evaluate (guest space)
     * Evaluates the API users permission's for records and fields within an App.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type90;
        header?: never;
        cookie?: never;
      };
      responses: __Type89;
    };
  };
  "/k/guest/{guestSpaceId}/v1/records/cursor.json": {
    parameters: __EmptyParameters;
    /**
     * Delete records cursor (guest space)
     * Deletes a cursor by specifying the cursor ID.
     */
    delete: {
      parameters: __Type501;
      requestBody: __Type85;
      responses: __Type83;
    };
    /**
     * Get records cursor (guest space)
     * Retrieves multiple records from an App by specifying the cursor ID.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type82;
        header?: never;
        cookie?: never;
      };
      responses: __Type81;
    };
    /**
     * Post records cursor (guest space)
     * Adds a cursor so that large amount of records can be obtained from an App.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type77;
      responses: __Type74;
    };
  };
  "/k/guest/{guestSpaceId}/v1/records/status.json": {
    parameters: __EmptyParameters;
    /**
     * Put records status (guest space)
     * Updates the Statuses of Multiple records of an App, that were set with the Process Management feature.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type70;
      responses: __Type67;
    };
  };
  "/k/guest/{guestSpaceId}/v1/search.json": {
    parameters: __EmptyParameters;
    /**
     * Post search (guest space)
     * Searches across Kintone, including App records and Thread posts.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type62;
      responses: __Type58;
    };
  };
  "/k/guest/{guestSpaceId}/v1/space.json": {
    parameters: __EmptyParameters;
    /**
     * Delete space (guest space)
     * Deletes a Space.
     */
    delete: {
      parameters: __Type501;
      requestBody: __Type54;
      responses: __Type52;
    };
    /**
     * Get space (guest space)
     * Gets information of a Space.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type51;
        header?: never;
        cookie?: never;
      };
      responses: __Type50;
    };
    /**
     * Put space (guest space)
     * Updates the settings of a Space.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type44;
      responses: __Type40;
    };
  };
  "/k/guest/{guestSpaceId}/v1/space/body.json": {
    parameters: __EmptyParameters;
    /**
     * Put space body (guest space)
     * Updates the body of a Space.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type39;
      responses: __Type36;
    };
  };
  "/k/guest/{guestSpaceId}/v1/space/guests.json": {
    parameters: __EmptyParameters;
    /**
     * Put space guests (guest space)
     */
    put: {
      parameters: __Type501;
      requestBody: {
        content: {
          "application/json": {
            "guests": Array<string>;
            "id": number;
          };
        };
      };
      responses: {
        /**
         * success case of space/guests/put
         */
        200: __Type18;
        "4XX": components["responses"]["Error"];
      };
    };
  };
  "/k/guest/{guestSpaceId}/v1/space/members.json": {
    parameters: __EmptyParameters;
    /**
     * Get space members (guest space)
     * Gets the list of Space Members of a Space.
     */
    get: {
      parameters: {
        path: __Type500;
        query: __Type35;
        header?: never;
        cookie?: never;
      };
      responses: __Type34;
    };
    /**
     * Put space members (guest space)
     * Updates the Members of a Space.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type30;
      responses: __Type27;
    };
  };
  "/k/guest/{guestSpaceId}/v1/space/thread.json": {
    parameters: __EmptyParameters;
    /**
     * Post space thread (guest space)
     * Adds a Thread in a Space.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type26;
      responses: __Type23;
    };
    /**
     * Put space thread (guest space)
     * Updates a Thread of a Space.
     */
    put: {
      parameters: __Type501;
      requestBody: __Type22;
      responses: __Type19;
    };
  };
  "/k/guest/{guestSpaceId}/v1/space/thread/comment.json": {
    parameters: __EmptyParameters;
    /**
     * Post space thread comment (guest space)
     * Adds a comment to a Thread of a Space.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type16;
      responses: __Type12;
    };
  };
  "/k/guest/{guestSpaceId}/v1/spaces/statistics.json": {
    parameters: __EmptyParameters;
    /**
     * Get spaces statistics (guest space)
     */
    get: {
      parameters: __Type502;
      responses: __Type9;
    };
  };
  "/k/guest/{guestSpaceId}/v1/template/space.json": {
    parameters: __EmptyParameters;
    /**
     * Post template space (guest space)
     * Creates a Space from a Space template.
     */
    post: {
      parameters: __Type501;
      requestBody: __Type5;
      responses: __Type2;
    };
  };
  "/k/guest/v1/search.json": {
    parameters: __EmptyParameters;
    /**
     * Post search (all participating guest spaces)
     * Searches across Kintone, including App records and Thread posts.
     */
    post: __Type63;
  };
  "/k/v1/app.json": {
    parameters: __EmptyParameters;
    /**
     * Get app
     * Gets general information of an App, including the name, description, related Space, creator and updater information.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type499;
        header?: never;
        cookie?: never;
      };
      responses: __Type498;
    };
  };
  "/k/v1/app/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get app acl
     * Gets the App permissions of an App.
     */
    get: {
      parameters: __Type350;
      responses: __Type494;
    };
    /**
     * Put app acl
     * Updates the App permissions of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type490;
      responses: __Type487;
    };
  };
  "/k/v1/app/actions.json": {
    parameters: __EmptyParameters;
    /**
     * Get app actions
     * Gets the Action settings of the App.
     */
    get: {
      parameters: __Type340;
      responses: __Type486;
    };
  };
  "/k/v1/app/adminNotes.json": {
    parameters: __EmptyParameters;
    /**
     * Get app admin notes
     * Gets notes for app administrator and their settings.
     */
    get: {
      parameters: __Type327;
      responses: __Type482;
    };
  };
  "/k/v1/app/customize.json": {
    parameters: __EmptyParameters;
    /**
     * Get app customize
     * Gets the JavaScript and CSS Customization settings of an App.
     */
    get: {
      parameters: __Type317;
      responses: __Type478;
    };
  };
  "/k/v1/app/form/fields.json": {
    parameters: __EmptyParameters;
    /**
     * Get app form fields
     * Gets the list of fields and field settings of an App.
     */
    get: {
      parameters: __Type149;
      responses: __Type473;
    };
  };
  "/k/v1/app/form/layout.json": {
    parameters: __EmptyParameters;
    /**
     * Get app form layout
     * Gets the field layout info of a form in an App.
     */
    get: {
      parameters: __Type181;
      responses: __Type469;
    };
  };
  "/k/v1/app/move.json": {
    parameters: __EmptyParameters;
    /**
     * Post app move
     * Changes the Space where an App belongs to.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type465;
      responses: __Type462;
    };
  };
  "/k/v1/app/notifications/general.json": {
    parameters: __EmptyParameters;
    /**
     * Get app notifications general
     * Gets the General Notification settings of the App.
     */
    get: {
      parameters: __Type181;
      responses: __Type461;
    };
  };
  "/k/v1/app/notifications/perRecord.json": {
    parameters: __EmptyParameters;
    /**
     * Get app notifications per record
     * Gets the Per Record Notification settings of the App.
     */
    get: {
      parameters: __Type263;
      responses: __Type457;
    };
  };
  "/k/v1/app/notifications/reminder.json": {
    parameters: __EmptyParameters;
    /**
     * Get app notifications reminder
     * Gets the Reminder Notification settings of the App.
     */
    get: {
      parameters: __Type253;
      responses: __Type453;
    };
  };
  "/k/v1/app/plugins.json": {
    parameters: __EmptyParameters;
    /**
     * Get app plugins
     * Gets the list of Plug-ins added to an App.
     */
    get: {
      parameters: __Type243;
      responses: __Type449;
    };
  };
  "/k/v1/app/reports.json": {
    parameters: __EmptyParameters;
    /**
     * Get app reports
     * Gets the Graph settings of the App.
     */
    get: {
      parameters: __Type149;
      responses: __Type445;
    };
  };
  "/k/v1/app/settings.json": {
    parameters: __EmptyParameters;
    /**
     * Get app settings
     * Gets the description, name, icon, revision and color theme of an App.
     */
    get: {
      parameters: __Type222;
      responses: __Type441;
    };
  };
  "/k/v1/app/status.json": {
    parameters: __EmptyParameters;
    /**
     * Get app status
     * Gets the process management settings of an App.
     */
    get: {
      parameters: __Type212;
      responses: __Type437;
    };
  };
  "/k/v1/app/views.json": {
    parameters: __EmptyParameters;
    /**
     * Get app views
     * Gets the View settings of an App.
     */
    get: {
      parameters: __Type202;
      responses: __Type433;
    };
  };
  "/k/v1/apps.json": {
    parameters: __EmptyParameters;
    /**
     * Get apps
     * Gets general information of multiple Apps, including the name, description, related Space, creator and updater information.
     */
    get: {
      parameters: {
        path?: never;
        query?: __Type429;
        header?: never;
        cookie?: never;
      };
      responses: __Type428;
    };
  };
  "/k/v1/apps/statistics.json": {
    parameters: __EmptyParameters;
    /**
     * Get apps statistics
     */
    get: {
      parameters: __Type11;
      responses: __Type424;
    };
  };
  "/k/v1/bulkRequest.json": {
    parameters: __EmptyParameters;
    /**
     * Post bulk request
     * Runs multiple API requests sequentially to multiple Apps.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type420;
      responses: __Type417;
    };
  };
  "/k/v1/field/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get field acl
     * Gets the Field permission settings of an App.
     */
    get: {
      parameters: __Type181;
      responses: __Type413;
    };
    /**
     * Put field acl
     * Updates the Field permission settings of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type409;
      responses: __Type406;
    };
  };
  "/k/v1/file.json": {
    parameters: __EmptyParameters;
    /**
     * Download file
     * Downloads files from an attachment field in an app.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type405;
        header?: never;
        cookie?: never;
      };
      responses: __Type404;
    };
    /**
     * Upload file
     * Uploads a file to Kintone.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "multipart/form-data": __externalSchemas["#/x-openapi-content-mapper-projections/2"];
        };
      };
      responses: __Type402;
    };
  };
  "/k/v1/form.json": {
    parameters: __EmptyParameters;
    /**
     * Get form
     * Retrieves the form details of an app.
     */
    get: {
      parameters: __Type181;
      responses: __Type399;
    };
  };
  "/k/v1/guests.json": {
    parameters: __EmptyParameters;
    /**
     * Delete guests
     * Deletes a Guest user from Kintone.
     */
    delete: {
      parameters: __EmptyParameters;
      requestBody: __Type395;
      responses: __Type392;
    };
    /**
     * Post guests
     * Adds Guest users to Kintone.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type391;
      responses: __Type388;
    };
  };
  "/k/v1/plugin.json": {
    parameters: __EmptyParameters;
    /**
     * Uninstall plugin
     * Uninstalls a plug-in from the Kintone environment.
     */
    delete: {
      parameters: __EmptyParameters;
      requestBody: __Type387;
      responses: __Type384;
    };
    /**
     * Install plugin
     * Imports a plug-in into Kintone.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type383;
      responses: __Type380;
    };
    /**
     * Put plugin
     * Updates an imported plug-in in Kintone.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type379;
      responses: __Type376;
    };
  };
  "/k/v1/plugin/apps.json": {
    parameters: __EmptyParameters;
    /**
     * Get plugin apps
     * Gets Apps that have the specified plug-In added.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type372;
        header?: never;
        cookie?: never;
      };
      responses: __Type371;
    };
  };
  "/k/v1/plugins.json": {
    parameters: __EmptyParameters;
    /**
     * Get plugins
     * Gets the list of plug-ins imported into Kintone.
     */
    get: {
      parameters: {
        path?: never;
        query?: __Type367;
        header?: never;
        cookie?: never;
      };
      responses: __Type366;
    };
  };
  "/k/v1/plugins/required.json": {
    parameters: __EmptyParameters;
    /**
     * Get plugins required
     * Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.
     */
    get: {
      parameters: {
        path?: never;
        query?: __Type362;
        header?: never;
        cookie?: never;
      };
      responses: __Type361;
    };
  };
  "/k/v1/preview/app.json": {
    parameters: __EmptyParameters;
    /**
     * Post preview app
     * Creates a preview App.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type357;
      responses: __Type354;
    };
  };
  "/k/v1/preview/app/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app acl
     * Gets the App permissions of an App.
     */
    get: {
      parameters: __Type350;
      responses: __Type348;
    };
    /**
     * Put preview app acl
     * Updates the App permissions of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type344;
      responses: __Type341;
    };
  };
  "/k/v1/preview/app/actions.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app actions
     * Gets the Action settings of the App.
     */
    get: {
      parameters: __Type340;
      responses: __Type338;
    };
    /**
     * Put preview app actions
     * Updates the Action settings of the App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type334;
      responses: __Type331;
    };
  };
  "/k/v1/preview/app/adminNotes.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app admin notes
     * Gets notes for app administrator and their settings.
     */
    get: {
      parameters: __Type327;
      responses: __Type325;
    };
    /**
     * Put preview app admin notes
     * Update the notes for App administrators and their settings.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type321;
      responses: __Type318;
    };
  };
  "/k/v1/preview/app/customize.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app customize
     * Gets the JavaScript and CSS Customization settings of an App.
     */
    get: {
      parameters: __Type317;
      responses: __Type315;
    };
    /**
     * Put preview app customize
     * Updates the JavaScript and CSS Customization settings of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type310;
      responses: __Type305;
    };
  };
  "/k/v1/preview/app/deploy.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app deploy
     * Gets the deployment status of the App settings for multiple Apps.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type304;
        header?: never;
        cookie?: never;
      };
      responses: __Type303;
    };
    /**
     * Deploy app
     * Updates the settings of a pre-live App to the live App.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type299;
      responses: __Type296;
    };
  };
  "/k/v1/preview/app/form/fields.json": {
    parameters: __EmptyParameters;
    /**
     * Delete preview app form fields
     * Deletes fields from a form of an App.
     */
    delete: {
      parameters: __EmptyParameters;
      requestBody: __Type295;
      responses: __Type292;
    };
    /**
     * Get preview app form fields
     * Gets the list of fields and field settings of an App.
     */
    get: {
      parameters: __Type149;
      responses: __Type291;
    };
    /**
     * Post preview app form fields
     * Adds fields to a form of an App.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type287;
      responses: __Type284;
    };
    /**
     * Put preview app form fields
     * Updates the field settings of fields in a form of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type283;
      responses: __Type280;
    };
  };
  "/k/v1/preview/app/form/layout.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app form layout
     * Gets the field layout info of a form in an App.
     */
    get: {
      parameters: __Type181;
      responses: __Type279;
    };
    /**
     * Put preview app form layout
     * Updates the field layout info of a form in an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type275;
      responses: __Type272;
    };
  };
  "/k/v1/preview/app/notifications/general.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app notifications general
     * Gets the General Notification settings of the App.
     */
    get: {
      parameters: __Type181;
      responses: __Type271;
    };
    /**
     * Put preview app notifications general
     * Updates the General Notification settings of the App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type267;
      responses: __Type264;
    };
  };
  "/k/v1/preview/app/notifications/perRecord.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app notifications per record
     * Gets the Per Record Notification settings of the App.
     */
    get: {
      parameters: __Type263;
      responses: __Type261;
    };
    /**
     * Put preview app notifications per record
     * Updates the Per Record Notification settings of the App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type257;
      responses: __Type254;
    };
  };
  "/k/v1/preview/app/notifications/reminder.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app notifications reminder
     * Gets the Reminder Notification settings of the App.
     */
    get: {
      parameters: __Type253;
      responses: __Type251;
    };
    /**
     * Put preview app notifications reminder
     * Updates the Reminder Notification settings of the App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type247;
      responses: __Type244;
    };
  };
  "/k/v1/preview/app/plugins.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app plugins
     * Gets the list of Plug-ins added to an App.
     */
    get: {
      parameters: __Type243;
      responses: __Type241;
    };
    /**
     * Post preview app plugins
     * Adds Plug-ins to an App.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type237;
      responses: __Type234;
    };
  };
  "/k/v1/preview/app/reports.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app reports
     * Gets the Graph settings of the App.
     */
    get: {
      parameters: __Type149;
      responses: __Type233;
    };
    /**
     * Put preview app reports
     * Updates the Graph settings of the App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type229;
      responses: __Type226;
    };
  };
  "/k/v1/preview/app/settings.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app settings
     * Gets the description, name, icon, revision and color theme of an App.
     */
    get: {
      parameters: __Type222;
      responses: __Type220;
    };
    /**
     * Put preview app settings
     * Updates the description, name, icon, revision and color theme of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type216;
      responses: __Type213;
    };
  };
  "/k/v1/preview/app/status.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app status
     * Gets the process management settings of an App.
     */
    get: {
      parameters: __Type212;
      responses: __Type210;
    };
    /**
     * Put preview app status
     * Updates the process management settings of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type206;
      responses: __Type203;
    };
  };
  "/k/v1/preview/app/views.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview app views
     * Gets the View settings of an App.
     */
    get: {
      parameters: __Type202;
      responses: __Type200;
    };
    /**
     * Put preview app views
     * Updates the View settings of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type196;
      responses: __Type193;
    };
  };
  "/k/v1/preview/field/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview field acl
     * Gets the Field permission settings of an App.
     */
    get: {
      parameters: __Type181;
      responses: __Type189;
    };
    /**
     * Put preview field acl
     * Updates the Field permission settings of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type185;
      responses: __Type182;
    };
  };
  "/k/v1/preview/form.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview form
     * Retrieves the form details of an app.
     */
    get: {
      parameters: __Type181;
      responses: __Type179;
    };
  };
  "/k/v1/preview/record/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get preview record acl
     * Gets the Record permission settings of an App.
     */
    get: {
      parameters: __Type149;
      responses: __Type175;
    };
    /**
     * Put preview record acl
     * Updates the Record permission settings of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type171;
      responses: __Type168;
    };
  };
  "/k/v1/record.json": {
    parameters: __EmptyParameters;
    /**
     * Get record
     * Retrieves details of 1 record from an App by specifying the App ID and Record ID.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type167;
        header?: never;
        cookie?: never;
      };
      responses: __Type166;
    };
    /**
     * Post record
     * Adds 1 record to an App.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type162;
      responses: __Type159;
    };
    /**
     * Put record
     * Updates details of 1 record in an App by specifying its record number, or a different unique key.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type155;
      responses: __Type152;
    };
  };
  "/k/v1/record/acl.json": {
    parameters: __EmptyParameters;
    /**
     * Get record acl
     * Gets the Record permission settings of an App.
     */
    get: {
      parameters: __Type149;
      responses: __Type147;
    };
    /**
     * Put record acl
     * Updates the Record permission settings of an App.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type143;
      responses: __Type140;
    };
  };
  "/k/v1/record/assignees.json": {
    parameters: __EmptyParameters;
    /**
     * Put record assignees
     * Updates the Assignees of a Record status, that was set with the Process Management feature.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type139;
      responses: __Type136;
    };
  };
  "/k/v1/record/async/token.json": {
    parameters: __EmptyParameters;
    /**
     * Post record async token
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            "app": string;
          };
        };
      };
      responses: {
        /**
         * success case of record/async/token/post
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": {
              "expiresIn"?: number;
              "token"?: string;
            };
          };
        };
        "4XX": components["responses"]["Error"];
      };
    };
  };
  "/k/v1/record/comment.json": {
    parameters: __EmptyParameters;
    /**
     * Delete record comment
     * Delete a comment in a record in an app.
     */
    delete: {
      parameters: __EmptyParameters;
      requestBody: __Type135;
      responses: __Type132;
    };
    /**
     * Post record comment
     * Add a comment to a record in an App.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type131;
      responses: __Type127;
    };
  };
  "/k/v1/record/comments.json": {
    parameters: __EmptyParameters;
    /**
     * Get record comments
     * Retrieves multiple comments from a record in an app.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type124;
        header?: never;
        cookie?: never;
      };
      responses: __Type123;
    };
  };
  "/k/v1/record/status.json": {
    parameters: __EmptyParameters;
    /**
     * Put record status
     * Updates the Status of a record of an App, that was set with the Process Management feature.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type119;
      responses: __Type116;
    };
  };
  "/k/v1/records.json": {
    parameters: __EmptyParameters;
    /**
     * Delete records
     * Deletes multiple records in an app.
     */
    delete: {
      parameters: __EmptyParameters;
      requestBody: __Type113;
      responses: __Type110;
    };
    /**
     * Get records
     * Retrieves details of multiple records from an App by specifying the App ID and a query string.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type109;
        header?: never;
        cookie?: never;
      };
      responses: __Type108;
    };
    /**
     * Post records
     * Adds multiple records to an App.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type104;
      responses: __Type101;
    };
    /**
     * Put records
     * Updates details of multiple records in an App, by specifying their record numbers, or their unique keys.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type97;
      responses: __Type94;
    };
  };
  "/k/v1/records/acl/evaluate.json": {
    parameters: __EmptyParameters;
    /**
     * Get records acl evaluate
     * Evaluates the API users permission's for records and fields within an App.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type90;
        header?: never;
        cookie?: never;
      };
      responses: __Type89;
    };
  };
  "/k/v1/records/cursor.json": {
    parameters: __EmptyParameters;
    /**
     * Delete records cursor
     * Deletes a cursor by specifying the cursor ID.
     */
    delete: {
      parameters: __EmptyParameters;
      requestBody: __Type85;
      responses: __Type83;
    };
    /**
     * Get records cursor
     * Retrieves multiple records from an App by specifying the cursor ID.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type82;
        header?: never;
        cookie?: never;
      };
      responses: __Type81;
    };
    /**
     * Post records cursor
     * Adds a cursor so that large amount of records can be obtained from an App.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type77;
      responses: __Type74;
    };
  };
  "/k/v1/records/status.json": {
    parameters: __EmptyParameters;
    /**
     * Put records status
     * Updates the Statuses of Multiple records of an App, that were set with the Process Management feature.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type70;
      responses: __Type67;
    };
  };
  "/k/v1/search.json": {
    parameters: __EmptyParameters;
    /**
     * Post search
     * Searches across Kintone, including App records and Thread posts.
     */
    post: __Type63;
  };
  "/k/v1/space.json": {
    parameters: __EmptyParameters;
    /**
     * Delete space
     * Deletes a Space.
     */
    delete: {
      parameters: __EmptyParameters;
      requestBody: __Type54;
      responses: __Type52;
    };
    /**
     * Get space
     * Gets information of a Space.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type51;
        header?: never;
        cookie?: never;
      };
      responses: __Type50;
    };
    /**
     * Put space
     * Updates the settings of a Space.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type44;
      responses: __Type40;
    };
  };
  "/k/v1/space/body.json": {
    parameters: __EmptyParameters;
    /**
     * Put space body
     * Updates the body of a Space.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type39;
      responses: __Type36;
    };
  };
  "/k/v1/space/members.json": {
    parameters: __EmptyParameters;
    /**
     * Get space members
     * Gets the list of Space Members of a Space.
     */
    get: {
      parameters: {
        path?: never;
        query: __Type35;
        header?: never;
        cookie?: never;
      };
      responses: __Type34;
    };
    /**
     * Put space members
     * Updates the Members of a Space.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type30;
      responses: __Type27;
    };
  };
  "/k/v1/space/thread.json": {
    parameters: __EmptyParameters;
    /**
     * Post space thread
     * Adds a Thread in a Space.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type26;
      responses: __Type23;
    };
    /**
     * Put space thread
     * Updates a Thread of a Space.
     */
    put: {
      parameters: __EmptyParameters;
      requestBody: __Type22;
      responses: __Type19;
    };
  };
  "/k/v1/space/thread/comment.json": {
    parameters: __EmptyParameters;
    /**
     * Post space thread comment
     * Adds a comment to a Thread of a Space.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type16;
      responses: __Type12;
    };
  };
  "/k/v1/spaces/statistics.json": {
    parameters: __EmptyParameters;
    /**
     * Get spaces statistics
     */
    get: {
      parameters: __Type11;
      responses: __Type9;
    };
  };
  "/k/v1/template/space.json": {
    parameters: __EmptyParameters;
    /**
     * Post template space
     * Creates a Space from a Space template.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type5;
      responses: __Type2;
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": {
    "file": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  };
  "#/x-openapi-content-mapper-projections/2": {
    "file": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
  };
  "#/x-openapi-content-mapper-projections/1": Blob;
  "#/x-openapi-content-mapper-projections/3": Blob;
}
interface __Container0 {
  [key: string]: (
    components["schemas"]["AppFormFieldsGetCalcFieldForm"]
    | components["schemas"]["AppFormFieldsGetCategoryFieldForm"]
    | components["schemas"]["AppFormFieldsGetDateFieldForm"]
    | components["schemas"]["AppFormFieldsGetDatetimeFieldForm"]
    | components["schemas"]["AppFormFieldsGetDecimalFieldForm"]
    | components["schemas"]["AppFormFieldsGetEditorFieldForm"]
    | components["schemas"]["AppFormFieldsGetFileFieldForm"]
    | components["schemas"]["AppFormFieldsGetGroupFieldForm"]
    | components["schemas"]["AppFormFieldsGetGroupSelectFieldForm"]
    | components["schemas"]["AppFormFieldsGetLinkFieldForm"]
    | components["schemas"]["AppFormFieldsGetLookupFieldForm"]
    | components["schemas"]["AppFormFieldsGetModifiedAtFieldForm"]
    | components["schemas"]["AppFormFieldsGetModifierFieldForm"]
    | components["schemas"]["AppFormFieldsGetMultipleCheckFieldForm"]
    | components["schemas"]["AppFormFieldsGetMultipleLineTextFieldForm"]
    | components["schemas"]["AppFormFieldsGetMultipleSelectFieldForm"]
    | components["schemas"]["AppFormFieldsGetOrganizationSelectFieldForm"]
    | components["schemas"]["AppFormFieldsGetRecordIdFieldForm"]
    | components["schemas"]["AppFormFieldsGetReferenceTableFieldForm"]
    | components["schemas"]["AppFormFieldsGetSingleCheckFieldForm"]
    | components["schemas"]["AppFormFieldsGetSingleLineTextFieldForm"]
    | components["schemas"]["AppFormFieldsGetSingleSelectFieldForm"]
    | components["schemas"]["AppFormFieldsGetStatusAssigneeFieldForm"]
    | components["schemas"]["AppFormFieldsGetStatusFieldForm"]
    | components["schemas"]["AppFormFieldsGetTableForm"]
    | components["schemas"]["AppFormFieldsGetTimeFieldForm"]
    | components["schemas"]["AppFormFieldsGetUserSelectFieldForm"]
  ) & (Record<string, unknown>);
}
interface __Container1 extends Array<(
  components["schemas"]["FormGetLayoutProperties"]
  | components["schemas"]["FormGetLabelProperties"]
  | components["schemas"]["FormGetBultinProperties"]
  | components["schemas"]["FormGetCalcSimpleProperties"]
  | components["schemas"]["FormGetDateSimpleProperties"]
  | components["schemas"]["FormGetDatetimeSimpleProperties"]
  | components["schemas"]["FormGetDecimalSimpleProperties"]
  | components["schemas"]["FormGetEditorSimpleProperties"]
  | components["schemas"]["FormGetFileSimpleProperties"]
  | components["schemas"]["FormGetLinkSimpleProperties"]
  | components["schemas"]["FormGetMultipleLineTextSimpleProperties"]
  | components["schemas"]["FormGetMultipleSelectSimpleProperties"]
  | components["schemas"]["FormGetSingleLineTextSimpleProperties"]
  | components["schemas"]["FormGetSingleSelectSimpleProperties"]
  | components["schemas"]["FormGetTimeSimpleProperties"]
  | components["schemas"]["FormGetUserSelectSimpleProperties"]
  | components["schemas"]["FormGetOrganizationSelectSimpleProperties"]
  | components["schemas"]["FormGetGroupSelectSimpleProperties"]
  | components["schemas"]["FormGetLookupSimpleProperties"]
  | components["schemas"]["FormGetReferenceTableLayoutProperties"]
  | components["schemas"]["FormGetSubTableLayoutProperties"]
  | components["schemas"]["FormGetSpacerProperties"]
) & (Record<string, unknown>)> {}
interface __Container2 {
  [key: string]: (
    components["schemas"]["PreviewAppFormFieldsGetCalcFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetCategoryFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetDateFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetDatetimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetDecimalFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetEditorFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetFileFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetGroupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetGroupSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetLinkFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetLookupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetModifiedAtFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetModifierFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetMultipleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetMultipleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetMultipleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetOrganizationSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetRecordIdFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetReferenceTableFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetSingleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetSingleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetSingleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetStatusAssigneeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetStatusFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetTableForm"]
    | components["schemas"]["PreviewAppFormFieldsGetTimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetUserSelectFieldForm"]
  ) & (Record<string, unknown>);
}
interface __Container3 {
  [key: string]: (
    components["schemas"]["PreviewAppFormFieldsPostCalcFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostCategoryFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostDateFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostDatetimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostDecimalFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostEditorFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostFileFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostGroupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostGroupSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostLinkFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostLookupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostModifiedAtFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostModifierFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostMultipleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostMultipleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostMultipleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostOrganizationSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostRecordIdFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostReferenceTableFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostSingleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostSingleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostSingleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostStatusAssigneeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostStatusFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostTableForm"]
    | components["schemas"]["PreviewAppFormFieldsPostTimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostUserSelectFieldForm"]
  ) & (Record<string, unknown>);
}
interface __Container4 {
  [key: string]: (
    components["schemas"]["PreviewAppFormFieldsPutCalcFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutCategoryFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutDateFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutDatetimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutDecimalFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutEditorFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutFileFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutGroupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutGroupSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutLinkFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutLookupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutModifiedAtFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutModifierFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutMultipleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutMultipleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutMultipleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutOrganizationSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutRecordIdFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutReferenceTableFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutSingleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutSingleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutSingleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutStatusAssigneeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutStatusFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutTableForm"]
    | components["schemas"]["PreviewAppFormFieldsPutTimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutUserSelectFieldForm"]
  ) & (Record<string, unknown>);
}
interface __Container5 extends Array<(
  components["schemas"]["PreviewFormGetLayoutProperties"]
  | components["schemas"]["PreviewFormGetLabelProperties"]
  | components["schemas"]["PreviewFormGetBultinProperties"]
  | components["schemas"]["PreviewFormGetCalcSimpleProperties"]
  | components["schemas"]["PreviewFormGetDateSimpleProperties"]
  | components["schemas"]["PreviewFormGetDatetimeSimpleProperties"]
  | components["schemas"]["PreviewFormGetDecimalSimpleProperties"]
  | components["schemas"]["PreviewFormGetEditorSimpleProperties"]
  | components["schemas"]["PreviewFormGetFileSimpleProperties"]
  | components["schemas"]["PreviewFormGetLinkSimpleProperties"]
  | components["schemas"]["PreviewFormGetMultipleLineTextSimpleProperties"]
  | components["schemas"]["PreviewFormGetMultipleSelectSimpleProperties"]
  | components["schemas"]["PreviewFormGetSingleLineTextSimpleProperties"]
  | components["schemas"]["PreviewFormGetSingleSelectSimpleProperties"]
  | components["schemas"]["PreviewFormGetTimeSimpleProperties"]
  | components["schemas"]["PreviewFormGetUserSelectSimpleProperties"]
  | components["schemas"]["PreviewFormGetOrganizationSelectSimpleProperties"]
  | components["schemas"]["PreviewFormGetGroupSelectSimpleProperties"]
  | components["schemas"]["PreviewFormGetLookupSimpleProperties"]
  | components["schemas"]["PreviewFormGetReferenceTableLayoutProperties"]
  | components["schemas"]["PreviewFormGetSubTableLayoutProperties"]
  | components["schemas"]["PreviewFormGetSpacerProperties"]
) & (Record<string, unknown>)> {}
interface __Container6 extends Array<components["schemas"]["SimpleRowWritableValue"]> {}
interface __Container7 {
  [key: string]: components["schemas"]["RecordObject"];
}
interface __Container8 {
  [key: string]: components["schemas"]["RecordWritableObject"];
}
interface __Container9 extends Array<components["schemas"]["SimpleRowValue"]> {}
type __Type0 = {
  "application/json": {
    "id"?: string;
  };
};
type __Type1 = {
  headers: __ResponseHeaders;
  content: __Type0;
};
type __Type2 = {
  /**
   * success case of template/space/post
   */
  200: __Type1;
  "4XX": components["responses"]["Error"];
};
type __Type3 = {
  /**
   * The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.
   * - `true`: Users will not be able to join/leave the Space or follow/unfollow threads.
   * - `false`: Users will be able to join/leave the Space and follow/unfollow threads.
   * If ignored, this value is `false`.
   */
  "fixedMember"?: boolean;
  /**
   * The Guest Space settings of the Space.
   * - `true`: The Space will be a Guest Space
   * - `false`: The Space will be a normal Space.
   * If ignored, this value is `false`.
   */
  "isGuest"?: boolean;
  /**
   * A list of members of the Space.
   * At least one Space Administrator must be specified.
   * Inactive and deleted users cannot be specified.
   */
  "members"?: Array<components["schemas"]["TemplateSpacePostMemberForm"]>;
  /**
   * The new name of the Space.
   */
  "name": string;
  /**
   * The Space Template ID.
   * For instructions on creating Space Templates, refer to the following article:
   * [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075)
   * The Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/
   */
  "id": number;
  /**
   * The "**Private**" settings of the Space.
   * - `true`: The Space will be Private.
   * - `false`: The Space will not be Private.
   * If the **isGuest** parameter is set to `true`, this value is also `true`.
   * If ignored, this value is `false`.
   */
  "isPrivate"?: boolean;
};
type __Type4 = {
  "application/json": __Type3;
};
type __Type5 = {
  content: __Type4;
};
type __Type6 = {
  "spaces"?: Array<components["schemas"]["SpacesStatisticsGetSpaceForm"]>;
};
type __Type7 = {
  "application/json": __Type6;
};
type __Type8 = {
  headers: __ResponseHeaders;
  content: __Type7;
};
type __Type9 = {
  /**
   * success case of spaces/statistics/get
   */
  200: __Type8;
  "4XX": components["responses"]["Error"];
};
type __Type10 = {
  "offset"?: string;
  "limit"?: string;
};
type __Type11 = {
  path?: never;
  query?: __Type10;
  header?: never;
  cookie?: never;
};
type __Type12 = {
  /**
   * success case of space/thread/comment/post
   */
  200: __Type1;
  "4XX": components["responses"]["Error"];
};
type __Type13 = {
  /**
   * An array including mentions, that notify other Kintone users.
   */
  "mentions"?: Array<components["schemas"]["SpaceThreadCommentPostMentionForm"]>;
  /**
   * An array including data of attachment files.
   * The maximum number of the files is 5.
   * Required, if comment.text is not set.
   */
  "files"?: Array<components["schemas"]["SpaceThreadCommentPostFileForm"]>;
  /**
   * The comment contents.
   * A line break can be specified by LF.
   * The maximum characters of the comment is 65535.
   * If the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.
   * Required, if comment.files is not set.
   */
  "text"?: string;
};
type __Type14 = {
  /**
   * An object including comment details.
   */
  "comment": __Type13;
  /**
   * The Thread ID.
   */
  "thread": number;
  /**
   * The Space ID.
   */
  "space": number;
};
type __Type15 = {
  "application/json": __Type14;
};
type __Type16 = {
  content: __Type15;
};
type __Type17 = {
  "application/json": Record<string, unknown>;
};
type __Type18 = {
  headers: __ResponseHeaders;
  content: __Type17;
};
type __Type19 = {
  /**
   * success case of space/thread/put
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type20 = {
  /**
   * The new name of the Thread.
   * Must be between 1 - 128 characters.
   * The name will not be updated if this parameter is ignored.
   * The Thread name of single threaded Spaces cannot be updated.
   */
  "name"?: string;
  /**
   * The Thread ID.
   * The Thread ID can be found in the URL of the Thread.
   * A Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.
   */
  "id": number;
  /**
   * The contents of the Thread body.
   * Write the contents as an HTML string, within 65535 characters.
   * If the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.
   * The Thread body will not be updated if this parameter is ignored.
   * HTML tags that cannot be used will be automatically removed.
   * HTML can be used to attach Apps, files and Emoji.
   * The usage of the @ mark to mention a user will not notify that user.
   */
  "body"?: string;
};
type __Type21 = {
  "application/json": __Type20;
};
type __Type22 = {
  content: __Type21;
};
type __Type23 = {
  /**
   * success case of space/thread/post
   */
  200: __Type1;
  "4XX": components["responses"]["Error"];
};
type __Type24 = {
  /**
   * The new name of the Thread.
   * Must be between 1 - 128 characters.
   */
  "name": string;
  /**
   * The Space ID.
   */
  "space": number;
};
type __Type25 = {
  "application/json": __Type24;
};
type __Type26 = {
  content: __Type25;
};
type __Type27 = {
  /**
   * success case of space/members/put
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type28 = {
  /**
   * A list of members of the Space.
   * At least one Space Administrator must be specified.
   * Inactive and deleted users cannot be specified.
   */
  "members"?: Array<components["schemas"]["SpaceMembersPutMemberForm"]>;
  /**
   * The Space ID.
   */
  "id": number;
};
type __Type29 = {
  "application/json": __Type28;
};
type __Type30 = {
  content: __Type29;
};
type __Type31 = {
  "members"?: Array<(components["schemas"]["SpaceMembersGetUserBean"] | components["schemas"]["SpaceMembersGetOrganizationBean"] | components["schemas"]["SpaceMembersGetGroupBean"]) & (Record<string, unknown>)>;
};
type __Type32 = {
  "application/json": __Type31;
};
type __Type33 = {
  headers: __ResponseHeaders;
  content: __Type32;
};
type __Type34 = {
  /**
   * success case of space/members/get
   */
  200: __Type33;
  "4XX": components["responses"]["Error"];
};
type __Type35 = {
  /**
   * The Space ID.
   */
  "id": number;
};
type __Type36 = {
  /**
   * success case of space/body/put
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type37 = {
  /**
   * The Space ID.
   */
  "id": number;
  /**
   * The contents of the body as an HTML string.
   * HTML tags that cannot be used will be automatically removed.
   * HTML can be used to attach Apps, files and Emoji.
   * The usage of the @ mark to mention a user will not notify that user.
   */
  "body": string;
};
type __Type38 = {
  "application/json": __Type37;
};
type __Type39 = {
  content: __Type38;
};
type __Type40 = {
  /**
   * success case of space/put
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type41 = {
  /**
   * The option set for the **Only Allow Space Administrators to Create Apps** setting
   * `EVERYONE`: all users can create apps.
   * `ADMIN`: only administrators can create apps.
   */
  "createApp"?: "EVERYONE" | "ADMIN";
};
type __Type42 = {
  /**
   * The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.
   * `true`: Users cannot join/leave the Space or follow/unfollow threads.
   * `false`: Users can join/leave the Space and follow/unfollow threads.
   */
  "fixedMember"?: boolean;
  /**
   * An object containing information of the space's permission settings.
   */
  "permissions"?: __Type41;
  /**
   * The new name of the Space.
   */
  "name"?: string;
  /**
   * The **Enable multiple threads** setting.
   * `true`: The Space is a Multi-threaded Space.
   * `false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.
   */
  "useMultiThread"?: boolean;
  /**
   * The display status for the **People** widget.
   * `true`: The **People** widget is displayed.
   * `false`: The **People** widget is not displayed.
   */
  "showMemberList"?: boolean;
  /**
   * The display status for the **Related Apps & Spaces** widget.
   * `true`: The **Related Apps & Spaces** widget is displayed.
   * `false`: The **Related Apps & Spaces** widget is not displayed.
   */
  "showRelatedLinkList"?: boolean;
  /**
   * The Space ID.
   */
  "id": number;
  /**
   * The **Private** settings of the Space.
   * `true`: The Space is private.
   * `false`: The Space is not private.
   */
  "isPrivate"?: boolean;
  /**
   * The display status for the **Announcement** widget.
   * `true`: The **Announcement** widget is displayed.
   * `false`: The **Announcement** widget is not displayed.
   */
  "showAnnouncement"?: boolean;
  /**
   * The display status for the **Threads** widget.
   * `true`: The **Threads** widget is displayed.
   * `false`: The **Threads** widget is not displayed.
   */
  "showThreadList"?: boolean;
  /**
   * The display status for the **Apps** widget.
   * `true`: The **Apps** widget is displayed.
   * `false`: The **Apps** widget is not displayed.
   */
  "showAppList"?: boolean;
};
type __Type43 = {
  "application/json": __Type42;
};
type __Type44 = {
  content: __Type43;
};
type __Type45 = {
  "createApp"?: "EVERYONE" | "ADMIN";
};
type __Type46 = {
  "code"?: string;
  "name"?: string;
};
type __Type47 = {
  "coverKey"?: string;
  "creator"?: __Type46;
  "isGuest"?: boolean;
  "modifier"?: __Type46;
  "memberCount"?: string;
  "attachedApps"?: Array<components["schemas"]["SpaceGetAttachedApp"]>;
  "isPrivate"?: boolean;
  "body"?: (string) | null;
  "showAppList"?: (boolean) | null;
  "coverUrl"?: string;
  "coverType"?: "BLOB" | "PRESET";
  "fixedMember"?: boolean;
  "permissions"?: __Type45;
  "name"?: string;
  "useMultiThread"?: boolean;
  "showMemberList"?: (boolean) | null;
  "showRelatedLinkList"?: (boolean) | null;
  "id"?: string;
  "showAnnouncement"?: (boolean) | null;
  "showThreadList"?: (boolean) | null;
  "defaultThread"?: string;
};
type __Type48 = {
  "application/json": __Type47;
};
type __Type49 = {
  headers: __ResponseHeaders;
  content: __Type48;
};
type __Type50 = {
  /**
   * success case of space/get
   */
  200: __Type49;
  "4XX": components["responses"]["Error"];
};
type __Type51 = {
  /**
   * The Space ID.
   * The Space ID can be found in the URL of the Space.
   * A Space with the URL of **https://{domainname}.kintone.com/k/#/space/111** has a Space ID of 111.
   */
  "id": number;
};
type __Type52 = {
  /**
   * success case of space/delete
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type53 = {
  "application/json": __Type35;
};
type __Type54 = {
  content: __Type53;
};
type __Type55 = {
  "hits"?: Array<components["schemas"]["SearchPostHit"]>;
  "nextPageToken"?: (string) | null;
};
type __Type56 = {
  "application/json": __Type55;
};
type __Type57 = {
  headers: __ResponseHeaders;
  content: __Type56;
};
type __Type58 = {
  /**
   * success case of search/post
   */
  200: __Type57;
  "4XX": components["responses"]["Error"];
};
type __Type59 = {
  /**
   * The sort criteria.
   * Specify one of the following values:
   * - `RELEVANCE`: Relevance to the keywords
   * - `CREATED_AT`: Created datetime
   * If ignored, this value is `RELEVANCE`.
   */
  "by"?: "RELEVANCE" | "CREATED_AT";
  /**
   * The sort direction.
   * Specify one of the following values:
   * - `ASC`: Ascending order
   * - `DESC`: Descending order
   * If ignored, this value is `DESC`.
   * `ASC` cannot be specified if `sort.by` is `RELEVANCE`.
   */
  "order"?: "ASC" | "DESC";
};
type __Type60 = {
  /**
   * The types of data to search.
   * Specify any of the following values:
   * - `RECORD`: Records
   * - `RECORD_COMMENT`: Record comments
   * - `SPACE`: Spaces
   * - `THREAD`: Threads
   * - `THREAD_COMMENT`: Thread comments
   * - `PEOPLE_COMMENT`: People comments
   * - `MESSAGE_COMMENT`: Message comments
   * - `ATTACHMENT`: Attachments
   * If ignored, all data types are searched.
   */
  "types"?: Array<(
    "RECORD"
    | "RECORD_COMMENT"
    | "SPACE"
    | "THREAD"
    | "THREAD_COMMENT"
    | "PEOPLE_COMMENT"
    | "MESSAGE_COMMENT"
    | "ATTACHMENT"
  )>;
  /**
   * The scopes to exclude from the search.
   * The maximum limit is 20 scopes.
   * If multiple scopes are specified, data that meets all conditions is returned.
   * If both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.
   */
  "excludeScopes"?: Array<components["schemas"]["SearchPostScopeForm"]>;
  /**
   * The log in names of the creators.
   * The maximum limit is 20 log in names.
   */
  "creators"?: Array<string>;
  /**
   * Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.
   * If ignored, this value is `false`.
   */
  "includeSynonyms"?: boolean;
  /**
   * The search conditions.
   * Specify between 1 and 20 conditions.
   * If multiple conditions are specified, data that meets all conditions is returned.
   */
  "query": Array<components["schemas"]["SearchPostQueryForm"]>;
  /**
   * The maximum number of results to retrieve.
   * Specify a value between 1 and 20.
   * If ignored, this value is `20`.
   * The response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.
   */
  "limit"?: number;
  /**
   * The search scopes.
   * The maximum limit is 20 scopes.
   * If multiple scopes are specified, data that meets any of the scopes is returned.
   */
  "scopes"?: Array<components["schemas"]["SearchPostScopeForm"]>;
  /**
   * The latest created datetime.
   * Returns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.
   * For more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.
   */
  "createdBefore"?: string;
  /**
   * The sort conditions.
   */
  "sort"?: __Type59;
  /**
   * The token used to retrieve the next page of search results.
   * Ignore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.
   * The token expires 30 minutes after it is issued. The request will fail if an expired token is specified.
   */
  "pageToken"?: string;
  /**
   * The earliest created datetime.
   * Returns data created on or after the specified datetime. This value cannot be later than `createdBefore`.
   * For more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.
   */
  "createdAfter"?: string;
};
type __Type61 = {
  "application/json": __Type60;
};
type __Type62 = {
  content: __Type61;
};
type __Type63 = {
  parameters: __EmptyParameters;
  requestBody: __Type62;
  responses: __Type58;
};
type __Type64 = {
  "records"?: Array<components["schemas"]["RecordsStatusPutRecordsStatusPutOutputFormRecord"]>;
};
type __Type65 = {
  "application/json": __Type64;
};
type __Type66 = {
  headers: __ResponseHeaders;
  content: __Type65;
};
type __Type67 = {
  /**
   * success case of records/status/put
   */
  200: __Type66;
  "4XX": components["responses"]["Error"];
};
type __Type68 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An array including information of the record to be updated. Up to 100 records can be specified.
   * Specifying more than 100 records will result in an error.
   */
  "records": Array<components["schemas"]["RecordsStatusPutRecordsStatusPutFormRecord"]>;
};
type __Type69 = {
  "application/json": __Type68;
};
type __Type70 = {
  content: __Type69;
};
type __Type71 = {
  "id": string;
  "totalCount": string;
};
type __Type72 = {
  "application/json": __Type71;
};
type __Type73 = {
  headers: __ResponseHeaders;
  content: __Type72;
};
type __Type74 = {
  /**
   * success case of records/cursor/post
   */
  200: __Type73;
  "4XX": components["responses"]["Error"];
};
type __Type75 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The maximum number of records the Get Cursor API can retrieve from this cursor with one request.
   * The maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.
   * To retrieve all records, repeatedly call the Get Cursor API.
   * For more information, refer to the following article:
   * [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)
   */
  "size"?: number;
  /**
   * The search condition for the records the cursor will walk over, written in Kintone's own query syntax.
   * The operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.
   * 
   * **`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.
   * 
   * Ignoring this parameter creates a cursor over all records that the credential can access.
   */
  "query"?: string;
  /**
   * The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:
   * [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)
   * If ignored, all accessible fields in the app will be returned.
   */
  "fields"?: Array<string>;
};
type __Type76 = {
  "application/json": __Type75;
};
type __Type77 = {
  content: __Type76;
};
type __Type78 = {
  "next": boolean;
  "records": Array<Record<string, components["schemas"]["RecordObject"]>>;
};
type __Type79 = {
  "application/json": __Type78;
};
type __Type80 = {
  headers: __ResponseHeaders;
  content: __Type79;
};
type __Type81 = {
  /**
   * success case of records/cursor/get
   */
  200: __Type80;
  "4XX": components["responses"]["Error"];
};
type __Type82 = {
  /**
   * The cursor ID.
   */
  "id": string;
};
type __Type83 = {
  /**
   * success case of records/cursor/delete
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type84 = {
  "application/json": __Type82;
};
type __Type85 = {
  content: __Type84;
};
type __Type86 = {
  "rights"?: Array<components["schemas"]["RecordsAclEvaluateGetRight"]>;
};
type __Type87 = {
  "application/json": __Type86;
};
type __Type88 = {
  headers: __ResponseHeaders;
  content: __Type87;
};
type __Type89 = {
  /**
   * success case of records/acl/evaluate/get
   */
  200: __Type88;
  "4XX": components["responses"]["Error"];
};
type __Type90 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An array of record IDs that will be evaluated.
   * The maximum limit is 100 IDs.
   */
  "ids": Array<string>;
};
type __Type91 = {
  "records": ([components["schemas"]["RecordsPutRecordBean"], ...Array<components["schemas"]["RecordsPutRecordBean"]>] | [components["schemas"]["RecordsPutUpsertRecordBean"], ...Array<components["schemas"]["RecordsPutUpsertRecordBean"]>]);
};
type __Type92 = {
  "application/json": __Type91;
};
type __Type93 = {
  headers: __ResponseHeaders;
  content: __Type92;
};
type __Type94 = {
  /**
   * success case of records/put
   */
  200: __Type93;
  "4XX": components["responses"]["Error"];
};
type __Type95 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.
   */
  "records": Array<components["schemas"]["RecordsPutRecordForm"]>;
  /**
   * A mode where adding and updating records can be processed at the same time.
   */
  "upsert"?: boolean;
};
type __Type96 = {
  "application/json": __Type95;
};
type __Type97 = {
  content: __Type96;
};
type __Type98 = {
  "ids": Array<string>;
  "revisions": Array<string>;
};
type __Type99 = {
  "application/json": __Type98;
};
type __Type100 = {
  headers: __ResponseHeaders;
  content: __Type99;
};
type __Type101 = {
  /**
   * success case of records/post
   */
  200: __Type100;
  "4XX": components["responses"]["Error"];
};
type __Type102 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * Holds an array of record objects, that contains field codes and their values.
   * The values that can be specified vary depending on the type of field.
   * Fields that are not included in the objects are added with their default value.
   * Objects containing field codes that do not exist are ignored.
   * For more information on field types, refer to the following article:
   * [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/)
   */
  "records": Array<Record<string, components["schemas"]["RecordWritableObject"]>>;
};
type __Type103 = {
  "application/json": __Type102;
};
type __Type104 = {
  content: __Type103;
};
type __Type105 = {
  "records": Array<Record<string, components["schemas"]["RecordObject"]>>;
  "totalCount"?: (string) | null;
};
type __Type106 = {
  "application/json": __Type105;
};
type __Type107 = {
  headers: __ResponseHeaders;
  content: __Type106;
};
type __Type108 = {
  /**
   * success case of records/get
   */
  200: __Type107;
  "4XX": components["responses"]["Error"];
};
type __Type109 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The search condition, written in Kintone's own query syntax. This is **not** SQL and **not** OData.
   * Ignoring this parameter returns all records that the credential can access.
   * 
   * The authoritative reference is [Query Strings](https://kintone.dev/en/docs/kintone/overview/query-string/). Its rules are reproduced below so that a correct query can be built without leaving this document.
   * 
   * ## Syntax rules
   * 
   * - The field code always goes on the **left** of the operator, never on the right.
   * - Wrap string values in double quotes: `Status in ("Closed")`. Numbers and times are unquoted: `price > 10`, `Time > 10:00`.
   * - Combine conditions with `and` / `or`, and group them with parentheses.
   * - Field codes are defined per App and are case-sensitive. Call `GET /k/v1/app/form/fields.json` first to obtain the exact field codes and their types. Do not guess field codes.
   * 
   * ## Operators allowed per field type
   * 
   * Using an operator that the field type does not support returns an error, so check the field type first.
   * 
   * | Field type | Allowed operators |
   * |---|---|
   * | Single-line text, Link | `=` `!=` `in` `not in` `like` `not like` |
   * | Multi-line text | `like` `not like` `is empty` `is not empty` — **`=` is not allowed** |
   * | Rich text | `like` `not like` |
   * | Number, Calculated | `=` `!=` `>` `<` `>=` `<=` `in` `not in` |
   * | Drop-down, Radio button, Check box, Multi-choice | **`in` / `not in` only — `=` is not allowed** |
   * | Date, Date and time, Time | `=` `!=` `>` `<` `>=` `<=` |
   * | Created datetime, Updated datetime | `=` `!=` `>` `<` `>=` `<=` |
   * | User selection, Department selection, Group selection | `in` `not in` |
   * | Created by, Updated by | `in` `not in` |
   * | Status | `=` `!=` `in` `not in` |
   * | Record number, `$id` | `=` `!=` `>` `<` `>=` `<=` `in` `not in` |
   * | Attachment | `like` `not like` `is empty` `is not empty` |
   * | Lookup | Same as the field type it looks up |
   * | Related Records, fields inside a Table | Same as the source field type, but `=` and `!=` are **not** allowed — use `in` / `not in` |
   * | Field group, Category | Cannot be used in a query |
   * 
   * To reference a field inside a Related Records field, use `<relatedRecordsFieldCode>.<fieldCode>`.
   * 
   * ## Functions
   * 
   * | Function | Applies to |
   * |---|---|
   * | `LOGINUSER()` | User selection, Created by, Updated by |
   * | `PRIMARY_ORGANIZATION()` | Department selection |
   * | `NOW()` `TODAY()` `YESTERDAY()` `TOMORROW()` | Date, Date and time, Created datetime, Updated datetime |
   * | `FROM_TODAY(n, "DAYS"\|"WEEKS"\|"MONTHS"\|"YEARS")` | same as above |
   * | `THIS_WEEK(SUNDAY..SATURDAY)` `LAST_WEEK()` `NEXT_WEEK()` | same as above |
   * | `THIS_MONTH(1..31\|LAST)` `LAST_MONTH()` `NEXT_MONTH()` | same as above |
   * | `THIS_YEAR()` `LAST_YEAR()` `NEXT_YEAR()` | same as above |
   * 
   * Arguments may be omitted to mean the whole week / month / year, e.g. `THIS_MONTH()`. Time fields accept no functions.
   * 
   * ## Options
   * 
   * Place these **after all conditions, in this exact order**: `order by`, `limit`, `offset`.
   * 
   * | Option | Meaning |
   * |---|---|
   * | `order by <fieldCode> asc\|desc` | Sort order. Separate multiple fields with commas. Defaults to record ID descending. |
   * | `limit <n>` | Number of records to return. Default 100, **maximum 500 for this API**. |
   * | `offset <n>` | Number of records to skip. **Maximum 10000.** To read past 10000 records, use the cursor API (`POST /k/v1/records/cursor.json`) instead. |
   * 
   * ## Escaping
   * 
   * Inside double quotes, escape `"` and `\` with a backslash. This is required for single-line text, multi-line text, rich text, check box, radio button, drop-down, multi-choice and status fields.
   * Example: `Checkbox in ("sample\"1\"")`
   * 
   * ## Examples
   * 
   * ```
   * Text like "sample" and Text_area like "sample" order by Created_datetime desc
   * Drop_down in ("value1", "value2") and (Multi_choice in ("value3") or Radio_button in ("value4"))
   * Time > 10:00 and Time < 19:00 and Created_datetime = TODAY() order by $id asc limit 10
   * User_selection in (LOGINUSER()) and Department_selection not in (PRIMARY_ORGANIZATION())
   * Company_DB.company_name in ("kintone") and Company_DB.location like "San Francisco"
   * Text_area is empty
   * ```
   */
  "query"?: string;
  /**
   * The field codes to be included in the response.
   * Ignoring this parameter will return all accessible fields that exist in the App.
   * When specifying this parameter in the request body, the number of field codes that can be specified is up to 1,000.
   * When specifying this parameter in a query string, the maximum index is 99.
   * Fields in a table cannot be specified.
   * To retrieve a field in a table, specify the field code of the table field. All fields in the table will be retrieved.
   */
  "fields"?: Array<string>;
  /**
   * If set to `true`, the total count of records that match the query conditions will be included in the response.
   * Ignoring this parameter will return `null`.
   */
  "totalCount"?: string;
};
type __Type110 = {
  /**
   * success case of records/delete
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type111 = {
  /**
   * The app ID.
   */
  "app": number;
  /**
   * Array of record IDs that will be deleted.
   * Up to 100 records can be specified.
   */
  "ids": Array<number>;
  /**
   * The Expected revision number.
   * The first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.
   * If the revision number does not match, an error will occur and no records will be deleted.
   * If the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.
   */
  "revisions"?: Array<number>;
};
type __Type112 = {
  "application/json": __Type111;
};
type __Type113 = {
  content: __Type112;
};
type __Type114 = {
  "application/json": {
    "revision"?: string;
  };
};
type __Type115 = {
  headers: __ResponseHeaders;
  content: __Type114;
};
type __Type116 = {
  /**
   * success case of record/status/put
   */
  200: __Type115;
  "4XX": components["responses"]["Error"];
};
type __Type117 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The Action name of the action to run.
   * If the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the following article:
   * [Configuring System Language](https://us.kintone.help/general/en/id/020114)
   */
  "action": string;
  /**
   * The record ID.
   */
  "id": number;
  /**
   * The next Assignee. Specify the Assignee's log in name.
   * Required if one of the following conditions are met:
   * - if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.
   * - if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.
   */
  "assignee"?: string;
  /**
   * The revision number of the record before updating the status.
   * If the specified revision is not the latest revision, the request will result in an error.
   * The revision will not be checked if this parameter is ignored, or -1 is specified.
   */
  "revision"?: number;
};
type __Type118 = {
  "application/json": __Type117;
};
type __Type119 = {
  content: __Type118;
};
type __Type120 = {
  "newer": boolean;
  "comments": Array<components["schemas"]["RecordCommentsGetCommentOutputForm"]>;
  "older": boolean;
};
type __Type121 = {
  "application/json": __Type120;
};
type __Type122 = {
  headers: __ResponseHeaders;
  content: __Type121;
};
type __Type123 = {
  /**
   * success case of record/comments/get
   */
  200: __Type122;
  "4XX": components["responses"]["Error"];
};
type __Type124 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * This skips the retrieval of the first number of comments.
   * "offset": 30 skips the first 30 comments, and retrieves from the 31st comment. There is no maximum for this value.
   */
  "offset"?: number;
  /**
   * The Record ID.
   */
  "record": number;
  /**
   * The number of records to retrieve.
   * "limit": 5 will retrieve the first 5 comments. The default and maximum is 10 comments.
   */
  "limit"?: number;
  /**
   * The sort order of the Comment ID. Specifying "asc" will sort the comments in ascending order, and "desc" will sort the comments in descending order.
   * If ignored, "desc" will be set.
   */
  "order"?: "ASC" | "DESC";
};
type __Type125 = {
  "application/json": {
    "id": string;
  };
};
type __Type126 = {
  headers: __ResponseHeaders;
  content: __Type125;
};
type __Type127 = {
  /**
   * success case of record/comment/post
   */
  200: __Type126;
  "4XX": components["responses"]["Error"];
};
type __Type128 = {
  /**
   * An array including information to mention other users.
   */
  "mentions"?: Array<components["schemas"]["RecordCommentPostMentionForm"]>;
  /**
   * The comment text.
   * The maximum length is 65,535 characters.
   */
  "text": string;
};
type __Type129 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The Record ID.
   */
  "record": number;
  /**
   * An object including comment details.
   */
  "comment": __Type128;
};
type __Type130 = {
  "application/json": __Type129;
};
type __Type131 = {
  content: __Type130;
};
type __Type132 = {
  /**
   * success case of record/comment/delete
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type133 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The Record ID.
   */
  "record": number;
  /**
   * The Comment ID.
   */
  "comment": number;
};
type __Type134 = {
  "application/json": __Type133;
};
type __Type135 = {
  content: __Type134;
};
type __Type136 = {
  /**
   * success case of record/assignees/put
   */
  200: __Type115;
  "4XX": components["responses"]["Error"];
};
type __Type137 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.
   */
  "assignees": Array<string>;
  /**
   * The Record ID.
   */
  "id": number;
  /**
   * The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.
   */
  "revision"?: number;
};
type __Type138 = {
  "application/json": __Type137;
};
type __Type139 = {
  content: __Type138;
};
type __Type140 = {
  /**
   * success case of record/acl/put
   */
  200: __Type115;
  "4XX": components["responses"]["Error"];
};
type __Type141 = {
  /**
   * The App ID.
   */
  "app"?: number;
  /**
   * An array listing data of record permissions. List in order of priority.
   */
  "rights": Array<components["schemas"]["RecordAclPutRightForm"]>;
  "id"?: number;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or -1 is specified.
   */
  "revision"?: number;
};
type __Type142 = {
  "application/json": __Type141;
};
type __Type143 = {
  content: __Type142;
};
type __Type144 = {
  "rights": Array<components["schemas"]["RecordAclGetRight"]>;
  "revision"?: string;
};
type __Type145 = {
  "application/json": __Type144;
};
type __Type146 = {
  headers: __ResponseHeaders;
  content: __Type145;
};
type __Type147 = {
  /**
   * success case of record/acl/get
   */
  200: __Type146;
  "4XX": components["responses"]["Error"];
};
type __Type148 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The localized language to retrieve the data in:
   * - `default`: retrieves the default names
   * - `en`: retrieves the localized English names
   * - `zh`: retrieves the localized Chinese names
   * - `ja`: retrieves the localized Japanese names
   * - `user`: retrieves the localized names, in the same language as the language setting* set on the user used for the authentication.
   * If ignored, the default names will be retrieved.
   */
  "lang"?: "default" | "user" | "ja" | "en" | "zh";
};
type __Type149 = {
  path?: never;
  query: __Type148;
  header?: never;
  cookie?: never;
};
type __Type150 = {
  "application/json": {
    "revision": string;
  };
};
type __Type151 = {
  headers: __ResponseHeaders;
  content: __Type150;
};
type __Type152 = {
  /**
   * success case of record/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type153 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.
   */
  "updateKey"?: (components["schemas"]["RecordPutUpdateKey"]);
  /**
   * Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the following article:
   * [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/)
   */
  "record"?: Record<string, components["schemas"]["RecordWritableObject"]>;
  /**
   * The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.
   */
  "id"?: number;
  /**
   * The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.
   */
  "revision"?: number;
};
type __Type154 = {
  "application/json": __Type153;
};
type __Type155 = {
  content: __Type154;
};
type __Type156 = {
  "id": string;
  "revision": string;
};
type __Type157 = {
  "application/json": __Type156;
};
type __Type158 = {
  headers: __ResponseHeaders;
  content: __Type157;
};
type __Type159 = {
  /**
   * success case of record/post
   */
  200: __Type158;
  "4XX": components["responses"]["Error"];
};
type __Type160 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * Field codes and values are specified in this object.
   * The values that can be specified vary depending on the type of field.
   * If ignored, the record will be added with default field values.
   * If field codes that don't exist are specified, these will be ignored.
   * For more information on field types, refer to the following article:
   * [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/)
   */
  "record": Record<string, components["schemas"]["RecordWritableObject"]>;
};
type __Type161 = {
  "application/json": __Type160;
};
type __Type162 = {
  content: __Type161;
};
type __Type163 = {
  "record": Record<string, components["schemas"]["RecordObject"]>;
};
type __Type164 = {
  "application/json": __Type163;
};
type __Type165 = {
  headers: __ResponseHeaders;
  content: __Type164;
};
type __Type166 = {
  /**
   * success case of record/get
   */
  200: __Type165;
  "4XX": components["responses"]["Error"];
};
type __Type167 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The Record ID.
   */
  "id": number;
};
type __Type168 = {
  /**
   * success case of preview/record/acl/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type169 = {
  /**
   * The App ID.
   */
  "app"?: number;
  /**
   * An array listing data of record permissions. List in order of priority.
   */
  "rights": Array<components["schemas"]["PreviewRecordAclPutRightForm"]>;
  "id"?: number;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or -1 is specified.
   */
  "revision"?: number;
};
type __Type170 = {
  "application/json": __Type169;
};
type __Type171 = {
  content: __Type170;
};
type __Type172 = {
  "rights"?: Array<components["schemas"]["PreviewRecordAclGetRight"]>;
  "revision"?: string;
};
type __Type173 = {
  "application/json": __Type172;
};
type __Type174 = {
  headers: __ResponseHeaders;
  content: __Type173;
};
type __Type175 = {
  /**
   * success case of preview/record/acl/get
   */
  200: __Type174;
  "4XX": components["responses"]["Error"];
};
type __Type176 = {
  "properties"?: Array<(
    components["schemas"]["PreviewFormGetLayoutProperties"]
    | components["schemas"]["PreviewFormGetLabelProperties"]
    | components["schemas"]["PreviewFormGetBultinProperties"]
    | components["schemas"]["PreviewFormGetCalcSimpleProperties"]
    | components["schemas"]["PreviewFormGetDateSimpleProperties"]
    | components["schemas"]["PreviewFormGetDatetimeSimpleProperties"]
    | components["schemas"]["PreviewFormGetDecimalSimpleProperties"]
    | components["schemas"]["PreviewFormGetEditorSimpleProperties"]
    | components["schemas"]["PreviewFormGetFileSimpleProperties"]
    | components["schemas"]["PreviewFormGetLinkSimpleProperties"]
    | components["schemas"]["PreviewFormGetMultipleLineTextSimpleProperties"]
    | components["schemas"]["PreviewFormGetMultipleSelectSimpleProperties"]
    | components["schemas"]["PreviewFormGetSingleLineTextSimpleProperties"]
    | components["schemas"]["PreviewFormGetSingleSelectSimpleProperties"]
    | components["schemas"]["PreviewFormGetTimeSimpleProperties"]
    | components["schemas"]["PreviewFormGetUserSelectSimpleProperties"]
    | components["schemas"]["PreviewFormGetOrganizationSelectSimpleProperties"]
    | components["schemas"]["PreviewFormGetGroupSelectSimpleProperties"]
    | components["schemas"]["PreviewFormGetLookupSimpleProperties"]
    | components["schemas"]["PreviewFormGetReferenceTableLayoutProperties"]
    | components["schemas"]["PreviewFormGetSubTableLayoutProperties"]
    | components["schemas"]["PreviewFormGetSpacerProperties"]
  ) & (Record<string, unknown>)>;
};
type __Type177 = {
  "application/json": __Type176;
};
type __Type178 = {
  headers: __ResponseHeaders;
  content: __Type177;
};
type __Type179 = {
  /**
   * success case of preview/form/get
   */
  200: __Type178;
  "4XX": components["responses"]["Error"];
};
type __Type180 = {
  /**
   * The App ID.
   */
  "app": number;
};
type __Type181 = {
  path?: never;
  query: __Type180;
  header?: never;
  cookie?: never;
};
type __Type182 = {
  /**
   * success case of preview/field/acl/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type183 = {
  /**
   * The App ID.
   */
  "app"?: number;
  /**
   * An array listing data of field permissions. List in order of priority.
   */
  "rights": Array<components["schemas"]["PreviewFieldAclPutRight"]>;
  "id"?: number;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or `-1` is specified.
   */
  "revision"?: number;
};
type __Type184 = {
  "application/json": __Type183;
};
type __Type185 = {
  content: __Type184;
};
type __Type186 = {
  "rights"?: Array<components["schemas"]["PreviewFieldAclGetRight"]>;
  "revision"?: string;
};
type __Type187 = {
  "application/json": __Type186;
};
type __Type188 = {
  headers: __ResponseHeaders;
  content: __Type187;
};
type __Type189 = {
  /**
   * success case of preview/field/acl/get
   */
  200: __Type188;
  "4XX": components["responses"]["Error"];
};
type __Type190 = {
  "views"?: Record<string, components["schemas"]["PreviewAppViewsPutResult"]>;
  "revision": string;
};
type __Type191 = {
  "application/json": __Type190;
};
type __Type192 = {
  headers: __ResponseHeaders;
  content: __Type191;
};
type __Type193 = {
  /**
   * success case of preview/app/views/put
   */
  200: __Type192;
  "4XX": components["responses"]["Error"];
};
type __Type194 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An object of data of Views.
   * When adding or updating views, specify the existing views.
   * If not specified, those views will be deleted.
   */
  "views": Record<string, (components["schemas"]["PreviewAppViewsPutListViewForm"] | components["schemas"]["PreviewAppViewsPutCalendarViewForm"] | components["schemas"]["PreviewAppViewsPutCustomViewForm"]) & (Record<string, unknown>)>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or `-1` is specified.
   */
  "revision"?: number;
};
type __Type195 = {
  "application/json": __Type194;
};
type __Type196 = {
  content: __Type195;
};
type __Type197 = {
  "views"?: Record<string, (
    components["schemas"]["PreviewAppViewsGetBuiltinListViewOutputForm"]
    | components["schemas"]["PreviewAppViewsGetBuiltinCalendarViewOutputForm"]
    | components["schemas"]["PreviewAppViewsGetListViewOutputForm"]
    | components["schemas"]["PreviewAppViewsGetCalendarViewOutputForm"]
    | components["schemas"]["PreviewAppViewsGetCustomViewOutputForm"]
  ) & (Record<string, unknown>)>;
  "revision"?: string;
};
type __Type198 = {
  "application/json": __Type197;
};
type __Type199 = {
  headers: __ResponseHeaders;
  content: __Type198;
};
type __Type200 = {
  /**
   * success case of preview/app/views/get
   */
  200: __Type199;
  "4XX": components["responses"]["Error"];
};
type __Type201 = {
  /**
   * The App ID
   */
  "app": number;
  /**
   * The localized language to retrieve the data in:
   * - `default`: retrieves the default names
   * - `en`: retrieves the localized English names
   * - `zh`: retrieves the localized Chinese names
   * - `ja`: retrieves the localized Japanese names
   * - `user`: retrieves the localized names, in the same language as the language setting* set on the user used for the authentication.
   */
  "lang"?: "default" | "user" | "ja" | "en" | "zh";
};
type __Type202 = {
  path?: never;
  query: __Type201;
  header?: never;
  cookie?: never;
};
type __Type203 = {
  /**
   * success case of preview/app/status/put
   */
  200: __Type115;
  "4XX": components["responses"]["Error"];
};
type __Type204 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * Whether process management is enabled.
   * - `true`: Process management is enabled.
   * - `false`: Process management is disabled.
   */
  "enable"?: boolean;
  /**
   * An array containing data of the Actions.
   */
  "actions"?: Array<components["schemas"]["PreviewAppStatusPutActionForm"]>;
  /**
   * The expected revision number of the App settings.
   * If it does not match the actual revision number, the request fails and the settings are not changed.
   * The revision number is not checked if this parameter is omitted or `-1` is specified.
   */
  "revision"?: number;
  /**
   * An object containing data of the process management statuses.
   * When adding or updating a status, specify the existing statuses in `states` as well.
   * If not specified, the existing statuses will be deleted.
   */
  "states"?: Record<string, components["schemas"]["PreviewAppStatusPutStateForm"]>;
};
type __Type205 = {
  "application/json": __Type204;
};
type __Type206 = {
  content: __Type205;
};
type __Type207 = {
  "enable"?: boolean;
  "actions"?: (Array<components["schemas"]["PreviewAppStatusGetActionForm"]>) | null;
  "states"?: (Record<string, components["schemas"]["PreviewAppStatusGetStateForm"]>) | null;
  "revision"?: string;
};
type __Type208 = {
  "application/json": __Type207;
};
type __Type209 = {
  headers: __ResponseHeaders;
  content: __Type208;
};
type __Type210 = {
  /**
   * success case of preview/app/status/get
   */
  200: __Type209;
  "4XX": components["responses"]["Error"];
};
type __Type211 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The language of the names to retrieve. Specify this when localized names are set for status names, action names, and similar items.
   * - `default`: retrieves the default names
   * - `en`: retrieves the localized English names
   * - `zh`: retrieves the localized Chinese names
   * - `ja`: retrieves the localized Japanese names
   * - `user`: retrieves the localized names in the display language set by the user running the API*
   * If omitted, the default names are retrieved.
   */
  "lang"?: "default" | "user" | "ja" | "en" | "zh";
};
type __Type212 = {
  path?: never;
  query: __Type211;
  header?: never;
  cookie?: never;
};
type __Type213 = {
  /**
   * success case of preview/app/settings/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type214 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The **Enable comments** setting.
   */
  "enableComments"?: string;
  /**
   * The record title.
   */
  "titleField"?: (components["schemas"]["PreviewAppSettingsPutTitleField"]);
  /**
   * An object containing information of the App icon.
   */
  "icon"?: (components["schemas"]["PreviewAppSettingsPutIconPresetForm"] | components["schemas"]["PreviewAppSettingsPutIconFileForm"]) & (Record<string, unknown>);
  /**
   * The App description. The maximum character limit is 10,000. HTML tags can be used.
   */
  "description"?: string;
  /**
   * The **Show thumbnails** setting.
   */
  "enableThumbnails"?: string;
  /**
   * The **Enable the feature to "duplicate record"** setting.
   */
  "enableDuplicateRecord"?: string;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or `-1` is specified.
   */
  "revision"?: number;
  /**
   * The **Enable inline record editing** setting.
   */
  "enableInlineRecordEditing"?: string;
  /**
   * The **Enable bulk deletion of records** setting.
   */
  "enableBulkDeletion"?: string;
  /**
   * The App name. The maximum character limit is 64.
   */
  "name"?: string;
  /**
   * The Color theme.
   * The following can be specified:
   * - `WHITE`: Default
   * - `RED`
   * - `BLUE`
   * - `GREEN`
   * - `YELLOW`
   * - `BLACK`
   */
  "theme"?: (
    "WHITE"
    | "CLIPBOARD"
    | "BINDER"
    | "PENCIL"
    | "CLIPS"
    | "RED"
    | "GREEN"
    | "BLUE"
    | "YELLOW"
    | "BLACK"
  );
  /**
   * The **Precision of numbers and calculations** setting.
   * For more information, refer to the following article on the Kintone Help site:
   * [Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)
   */
  "numberPrecision"?: (components["schemas"]["PreviewAppSettingsPutNumberPrecision"]);
  /**
   * The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.
   */
  "firstMonthOfFiscalYear"?: string;
};
type __Type215 = {
  "application/json": __Type214;
};
type __Type216 = {
  content: __Type215;
};
type __Type217 = {
  "enableComments"?: boolean;
  "titleField"?: components["schemas"]["PreviewAppSettingsGetTitleField"];
  "icon"?: (components["schemas"]["PreviewAppSettingsGetIconPresetForm"] | components["schemas"]["PreviewAppSettingsGetIconFileForm"]) & (Record<string, unknown>);
  "description"?: string;
  "enableThumbnails"?: boolean;
  "enableDuplicateRecord"?: boolean;
  "revision"?: string;
  "enableInlineRecordEditing"?: boolean;
  "enableBulkDeletion"?: boolean;
  "name"?: string;
  "theme"?: (
    "WHITE"
    | "CLIPBOARD"
    | "BINDER"
    | "PENCIL"
    | "CLIPS"
    | "RED"
    | "GREEN"
    | "BLUE"
    | "YELLOW"
    | "BLACK"
  );
  "numberPrecision"?: components["schemas"]["PreviewAppSettingsGetNumberPrecision"];
  "firstMonthOfFiscalYear"?: string;
};
type __Type218 = {
  "application/json": __Type217;
};
type __Type219 = {
  headers: __ResponseHeaders;
  content: __Type218;
};
type __Type220 = {
  /**
   * success case of preview/app/settings/get
   */
  200: __Type219;
  "4XX": components["responses"]["Error"];
};
type __Type221 = {
  /**
   * The app ID.
   */
  "app": number;
  /**
   * The localized language to retrieve the data in:
   * - `default`: retrieves the default names
   * - `en`: retrieves the localized English names
   * - `zh`: retrieves the localized Chinese names
   * - `ja`: retrieves the localized Japanese names
   * - `user`: retrieves the localized names, in the same language as the language setting* set on the user used for the authentication.
   * If ignored, the default names will be retrieved.
   */
  "lang"?: "default" | "user" | "ja" | "en" | "zh";
};
type __Type222 = {
  path?: never;
  query: __Type221;
  header?: never;
  cookie?: never;
};
type __Type223 = {
  "reports"?: Record<string, components["schemas"]["PreviewAppReportsPutReportResult"]>;
  "revision": string;
};
type __Type224 = {
  "application/json": __Type223;
};
type __Type225 = {
  headers: __ResponseHeaders;
  content: __Type224;
};
type __Type226 = {
  /**
   * success case of preview/app/reports/put
   */
  200: __Type225;
  "4XX": components["responses"]["Error"];
};
type __Type227 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An object listing Graph information.
   * The key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.
   */
  "reports": Record<string, (components["schemas"]["PreviewAppReportsPutReport"] | components["schemas"]["PreviewAppReportsPutReportWithChartMode"]) & (Record<string, unknown>)>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored or -1 is specified.
   */
  "revision"?: number;
};
type __Type228 = {
  "application/json": __Type227;
};
type __Type229 = {
  content: __Type228;
};
type __Type230 = {
  "reports"?: Record<string, (components["schemas"]["PreviewAppReportsGetReport"] | components["schemas"]["PreviewAppReportsGetReportWithChartMode"]) & (Record<string, unknown>)>;
  "revision"?: string;
};
type __Type231 = {
  "application/json": __Type230;
};
type __Type232 = {
  headers: __ResponseHeaders;
  content: __Type231;
};
type __Type233 = {
  /**
   * success case of preview/app/reports/get
   */
  200: __Type232;
  "4XX": components["responses"]["Error"];
};
type __Type234 = {
  /**
   * success case of preview/app/plugins/post
   */
  200: __Type115;
  "4XX": components["responses"]["Error"];
};
type __Type235 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The Plug-in IDs that will be added to the App.
   */
  "ids": Array<string>;
  /**
   * Specify the expected current revision number for the App.
   * The request will fail if the stated revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored or `-1` is specified.
   */
  "revision"?: number;
};
type __Type236 = {
  "application/json": __Type235;
};
type __Type237 = {
  content: __Type236;
};
type __Type238 = {
  "plugins"?: Array<components["schemas"]["PreviewAppPluginsGetPluginForm"]>;
  "revision"?: string;
};
type __Type239 = {
  "application/json": __Type238;
};
type __Type240 = {
  headers: __ResponseHeaders;
  content: __Type239;
};
type __Type241 = {
  /**
   * success case of preview/app/plugins/get
   */
  200: __Type240;
  "4XX": components["responses"]["Error"];
};
type __Type242 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The localized language to retrieve the data in:
   * - `en`: retrieves the localized English names
   * - `zh`: retrieves the localized Chinese names
   * - `ja`: retrieves the localized Japanese names
   * - `es`: retrieves the localized Spanish names
   * If ignored, the default names will be retrieved.
   */
  "lang"?: "JA" | "EN" | "ZH" | "ES";
};
type __Type243 = {
  path?: never;
  query: __Type242;
  header?: never;
  cookie?: never;
};
type __Type244 = {
  /**
   * success case of preview/app/notifications/reminder/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type245 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The timezone that determines the Reminder notification's timing. This reflects the "Reminder Time Zone" dropdown option.
   * If the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.
   */
  "timezone"?: string;
  /**
   * An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.
   * If an empty array is sent, all the recipients will be removed.
   * If this parameter is ignored, no changes will be made to the "Notification Trigger" options.
   */
  "notifications"?: Array<components["schemas"]["PreviewAppNotificationsReminderPutNotification"]>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored or -1 is specified.
   */
  "revision"?: number;
};
type __Type246 = {
  "application/json": __Type245;
};
type __Type247 = {
  content: __Type246;
};
type __Type248 = {
  "timezone"?: (string) | null;
  "notifications"?: Array<components["schemas"]["PreviewAppNotificationsReminderGetNotification"]>;
  "revision"?: string;
};
type __Type249 = {
  "application/json": __Type248;
};
type __Type250 = {
  headers: __ResponseHeaders;
  content: __Type249;
};
type __Type251 = {
  /**
   * success case of preview/app/notifications/reminder/get
   */
  200: __Type250;
  "4XX": components["responses"]["Error"];
};
type __Type252 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * Set this parameter if there are fields that contain multiple options, and the Localization Settings have been set for those option names. For more information, refer to the following article:
   * [Setting Localized Names](https://us.kintone.help/k/en/id/040557)
   * The localized language to retrieve the data in:
   * - `default`: retrieves the default names
   * - `en`: retrieves the localized English names
   * - `zh`: retrieves the localized Chinese names
   * - `ja`: retrieves the localized Japanese names
   * - `user`: retrieves the localized names, in the same language as the language setting* set on the user used for the authentication.
   * If ignored, the default names will be retrieved.
   */
  "lang"?: "default" | "user" | "ja" | "en" | "zh";
};
type __Type253 = {
  path?: never;
  query: __Type252;
  header?: never;
  cookie?: never;
};
type __Type254 = {
  /**
   * success case of preview/app/notifications/perRecord/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type255 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An array of objects containing data of the Per Record Notification settings.
   * If the array is empty, all of the Per Record Notification settings will be deleted.
   * If ignored, this setting will not be changed.
   */
  "notifications": Array<components["schemas"]["PreviewAppNotificationsPerRecordPutNotification"]>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored or -1 is specified.
   */
  "revision"?: number;
};
type __Type256 = {
  "application/json": __Type255;
};
type __Type257 = {
  content: __Type256;
};
type __Type258 = {
  "notifications"?: Array<components["schemas"]["PreviewAppNotificationsPerRecordGetNotification"]>;
  "revision"?: string;
};
type __Type259 = {
  "application/json": __Type258;
};
type __Type260 = {
  headers: __ResponseHeaders;
  content: __Type259;
};
type __Type261 = {
  /**
   * success case of preview/app/notifications/perRecord/get
   */
  200: __Type260;
  "4XX": components["responses"]["Error"];
};
type __Type262 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * Set this parameter if there are fields that contain multiple options, and the Localization Settings have been set for those option names. For more information, refer to the following article:
   * [Setting Localized Names](https://us.kintone.help/k/en/id/040557)
   * The response parameter `notifications[].filterCond` will include the localized option names in the query string.
   * - `default`: retrieves the default names
   * - `en`: retrieves the localized English names
   * - `zh`: retrieves the localized Chinese names
   * - `ja`: retrieves the localized Japanese names
   * - `user`: retrieves the localized names, in the same language as the language setting* set on the user used for the authentication.
   * If ignored, the default names will be retrieved.
   */
  "lang"?: "default" | "user" | "ja" | "en" | "zh";
};
type __Type263 = {
  path?: never;
  query: __Type262;
  header?: never;
  cookie?: never;
};
type __Type264 = {
  /**
   * success case of preview/app/notifications/general/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type265 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.
   * - `true`: Notify all commenters of the record when a comment is posted
   * - `false`: Do not notify all commenters of the record when a comment is posted
   * If ignored, this setting will not be changed.
   */
  "notifyToCommenter"?: boolean;
  /**
   * An array of objects consisting of "Recipients and Conditions" options.
   * If an empty array is sent, all the recipients will be removed.
   * If this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.
   */
  "notifications"?: Array<components["schemas"]["PreviewAppNotificationsGeneralPutNotification"]>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored or -1 is specified.
   */
  "revision"?: number;
};
type __Type266 = {
  "application/json": __Type265;
};
type __Type267 = {
  content: __Type266;
};
type __Type268 = {
  "notifyToCommenter"?: boolean;
  "notifications"?: Array<components["schemas"]["PreviewAppNotificationsGeneralGetNotification"]>;
  "revision"?: string;
};
type __Type269 = {
  "application/json": __Type268;
};
type __Type270 = {
  headers: __ResponseHeaders;
  content: __Type269;
};
type __Type271 = {
  /**
   * success case of preview/app/notifications/general/get
   */
  200: __Type270;
  "4XX": components["responses"]["Error"];
};
type __Type272 = {
  /**
   * success case of preview/app/form/layout/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type273 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * A list of field layouts for each row.
   */
  "layout": Array<(components["schemas"]["PreviewAppFormLayoutPutRow"] | components["schemas"]["PreviewAppFormLayoutPutGroupRow"] | components["schemas"]["PreviewAppFormLayoutPutSubtableRow"]) & (Record<string, unknown>)>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or `-1` is specified.
   */
  "revision"?: number;
};
type __Type274 = {
  "application/json": __Type273;
};
type __Type275 = {
  content: __Type274;
};
type __Type276 = {
  "layout"?: Array<(components["schemas"]["PreviewAppFormLayoutGetRow"] | components["schemas"]["PreviewAppFormLayoutGetGroupRow"] | components["schemas"]["PreviewAppFormLayoutGetSubtableRow"]) & (Record<string, unknown>)>;
  "revision"?: string;
};
type __Type277 = {
  "application/json": __Type276;
};
type __Type278 = {
  headers: __ResponseHeaders;
  content: __Type277;
};
type __Type279 = {
  /**
   * success case of preview/app/form/layout/get
   */
  200: __Type278;
  "4XX": components["responses"]["Error"];
};
type __Type280 = {
  /**
   * success case of preview/app/form/fields/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type281 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An object with data of the field settings.
   */
  "properties": Record<string, (
    components["schemas"]["PreviewAppFormFieldsPutCalcFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutCategoryFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutDateFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutDatetimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutDecimalFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutEditorFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutFileFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutGroupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutGroupSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutLinkFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutLookupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutModifiedAtFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutModifierFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutMultipleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutMultipleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutMultipleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutOrganizationSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutRecordIdFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutReferenceTableFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutSingleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutSingleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutSingleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutStatusAssigneeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutStatusFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutTableForm"]
    | components["schemas"]["PreviewAppFormFieldsPutTimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPutUserSelectFieldForm"]
  ) & (Record<string, unknown>)>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or `-1` is specified.
   */
  "revision"?: number;
};
type __Type282 = {
  "application/json": __Type281;
};
type __Type283 = {
  content: __Type282;
};
type __Type284 = {
  /**
   * success case of preview/app/form/fields/post
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type285 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An object with data of the field settings.
   */
  "properties": Record<string, (
    components["schemas"]["PreviewAppFormFieldsPostCalcFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostCategoryFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostDateFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostDatetimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostDecimalFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostEditorFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostFileFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostGroupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostGroupSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostLinkFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostLookupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostModifiedAtFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostModifierFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostMultipleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostMultipleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostMultipleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostOrganizationSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostRecordIdFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostReferenceTableFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostSingleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostSingleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostSingleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostStatusAssigneeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostStatusFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostTableForm"]
    | components["schemas"]["PreviewAppFormFieldsPostTimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsPostUserSelectFieldForm"]
  ) & (Record<string, unknown>)>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or `-1` is specified.
   */
  "revision"?: number;
};
type __Type286 = {
  "application/json": __Type285;
};
type __Type287 = {
  content: __Type286;
};
type __Type288 = {
  "properties"?: Record<string, (
    components["schemas"]["PreviewAppFormFieldsGetCalcFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetCategoryFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetDateFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetDatetimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetDecimalFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetEditorFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetFileFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetGroupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetGroupSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetLinkFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetLookupFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetModifiedAtFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetModifierFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetMultipleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetMultipleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetMultipleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetOrganizationSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetRecordIdFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetReferenceTableFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetSingleCheckFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetSingleLineTextFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetSingleSelectFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetStatusAssigneeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetStatusFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetTableForm"]
    | components["schemas"]["PreviewAppFormFieldsGetTimeFieldForm"]
    | components["schemas"]["PreviewAppFormFieldsGetUserSelectFieldForm"]
  ) & (Record<string, unknown>)>;
  "revision"?: string;
};
type __Type289 = {
  "application/json": __Type288;
};
type __Type290 = {
  headers: __ResponseHeaders;
  content: __Type289;
};
type __Type291 = {
  /**
   * success case of preview/app/form/fields/get
   */
  200: __Type290;
  "4XX": components["responses"]["Error"];
};
type __Type292 = {
  /**
   * success case of preview/app/form/fields/delete
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type293 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The list of field codes of the fields to delete.
   * Up to 100 field codes can be specified.
   */
  "fields": Array<string>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or `-1` is specified.
   */
  "revision"?: number;
};
type __Type294 = {
  "application/json": __Type293;
};
type __Type295 = {
  content: __Type294;
};
type __Type296 = {
  /**
   * success case of preview/app/deploy/post
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type297 = {
  /**
   * Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.
   */
  "revert"?: boolean;
  /**
   * The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.
   * If Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.
   */
  "apps": Array<components["schemas"]["PreviewAppDeployPostAppForm"]>;
};
type __Type298 = {
  "application/json": __Type297;
};
type __Type299 = {
  content: __Type298;
};
type __Type300 = {
  "apps": Array<components["schemas"]["PreviewAppDeployGetAppForm"]>;
};
type __Type301 = {
  "application/json": __Type300;
};
type __Type302 = {
  headers: __ResponseHeaders;
  content: __Type301;
};
type __Type303 = {
  /**
   * success case of preview/app/deploy/get
   */
  200: __Type302;
  "4XX": components["responses"]["Error"];
};
type __Type304 = {
  /**
   * The list of Apps to check the deploy statuses of. The Maximum limit is 300.
   * If Apps in Guest Spaces are specified, all Apps specified in the request must belong to that Guest Space.
   */
  "apps": Array<string>;
};
type __Type305 = {
  /**
   * success case of preview/app/customize/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type306 = {
  /**
   * An array listing data of CSS files for mobile.
   */
  "css"?: Array<(components["schemas"]["PreviewAppCustomizePutUrlContentForm"] | components["schemas"]["PreviewAppCustomizePutFileContentForm"]) & (Record<string, unknown>)>;
  /**
   * An array listing data of JavaScript files.
   */
  "js"?: Array<(components["schemas"]["PreviewAppCustomizePutUrlContentForm"] | components["schemas"]["PreviewAppCustomizePutFileContentForm"]) & (Record<string, unknown>)>;
};
type __Type307 = {
  /**
   * An array listing data of CSS files for desktop.
   */
  "css"?: Array<(components["schemas"]["PreviewAppCustomizePutUrlContentForm"] | components["schemas"]["PreviewAppCustomizePutFileContentForm"]) & (Record<string, unknown>)>;
  /**
   * An array listing data of JavaScript files.
   */
  "js"?: Array<(components["schemas"]["PreviewAppCustomizePutUrlContentForm"] | components["schemas"]["PreviewAppCustomizePutFileContentForm"]) & (Record<string, unknown>)>;
};
type __Type308 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An object containing data of JavaScript and CSS files for the desktop.
   */
  "desktop"?: __Type307;
  /**
   * The scope of customization
   * - `ALL`: Affect all users
   * - `ADMIN`: Affect only App administrators
   * - `NONE`: Disable
   */
  "scope"?: "ALL" | "ADMIN" | "NONE";
  /**
   * An object containing data of JavaScript and CSS files for the mobile.
   */
  "mobile"?: __Type306;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or `-1` is specified.
   */
  "revision"?: number;
};
type __Type309 = {
  "application/json": __Type308;
};
type __Type310 = {
  content: __Type309;
};
type __Type311 = {
  "css"?: Array<(components["schemas"]["PreviewAppCustomizeGetUrlContentForm"] | components["schemas"]["PreviewAppCustomizeGetFileContentForm"]) & (Record<string, unknown>)>;
  "js"?: Array<(components["schemas"]["PreviewAppCustomizeGetUrlContentForm"] | components["schemas"]["PreviewAppCustomizeGetFileContentForm"]) & (Record<string, unknown>)>;
};
type __Type312 = {
  "desktop"?: __Type311;
  "scope"?: "ALL" | "ADMIN" | "NONE";
  "mobile"?: __Type311;
  "revision"?: string;
};
type __Type313 = {
  "application/json": __Type312;
};
type __Type314 = {
  headers: __ResponseHeaders;
  content: __Type313;
};
type __Type315 = {
  /**
   * success case of preview/app/customize/get
   */
  200: __Type314;
  "4XX": components["responses"]["Error"];
};
type __Type316 = {
  /**
   * The app ID.
   */
  "app": number;
};
type __Type317 = {
  path?: never;
  query: __Type316;
  header?: never;
  cookie?: never;
};
type __Type318 = {
  /**
   * success case of preview/app/adminNotes/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type319 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The content of the notes.
   * The content must be between 0 to 10000 characters.
   * If the parameter is omitted, the content will not change.
   */
  "content"?: string;
  /**
   * The revision number of the App settings.
   * If the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.
   * The revision will not be checked if this parameter is ignored or `-1` is specified.
   */
  "revision"?: number;
  /**
   * The permission settings to include this note in app templates or duplicates
   * - `true`: include
   * - `false`: do not include
   * If the parameter is omitted, the content will not change.
   */
  "includeInTemplateAndDuplicates"?: string;
};
type __Type320 = {
  "application/json": __Type319;
};
type __Type321 = {
  content: __Type320;
};
type __Type322 = {
  "content"?: string;
  "includeInTemplateAndDuplicates"?: boolean;
  "revision"?: string;
};
type __Type323 = {
  "application/json": __Type322;
};
type __Type324 = {
  headers: __ResponseHeaders;
  content: __Type323;
};
type __Type325 = {
  /**
   * success case of preview/app/adminNotes/get
   */
  200: __Type324;
  "4XX": components["responses"]["Error"];
};
type __Type326 = {
  /**
   * The App ID.
   */
  "app": string;
};
type __Type327 = {
  path?: never;
  query: __Type326;
  header?: never;
  cookie?: never;
};
type __Type328 = {
  "actions"?: Record<string, components["schemas"]["PreviewAppActionsPutActionResult"]>;
  "revision": string;
};
type __Type329 = {
  "application/json": __Type328;
};
type __Type330 = {
  headers: __ResponseHeaders;
  content: __Type329;
};
type __Type331 = {
  /**
   * success case of preview/app/actions/put
   */
  200: __Type330;
  "4XX": components["responses"]["Error"];
};
type __Type332 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An object listing `Action` settings.
   * The object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.
   * The values of the key are the various `Action` settings associated with that `Action`.
   */
  "actions": Record<string, components["schemas"]["PreviewAppActionsPutAction"]>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored or `-1` is specified.
   */
  "revision"?: number;
};
type __Type333 = {
  "application/json": __Type332;
};
type __Type334 = {
  content: __Type333;
};
type __Type335 = {
  "actions"?: Record<string, components["schemas"]["PreviewAppActionsGetAction"]>;
  "revision"?: string;
};
type __Type336 = {
  "application/json": __Type335;
};
type __Type337 = {
  headers: __ResponseHeaders;
  content: __Type336;
};
type __Type338 = {
  /**
   * success case of preview/app/actions/get
   */
  200: __Type337;
  "4XX": components["responses"]["Error"];
};
type __Type339 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The localized language to retrieve the data in:
   * - `default`: retrieves the default names
   * - `en`: retrieves the localized English names
   * - `zh`: retrieves the localized Chinese names
   * - `ja`: retrieves the localized Japanese names
   * - `user`: retrieves the localized names in the same language as the language setting* set on the user used for the authentication.
   * If ignored, the default names will be retrieved.
   */
  "lang"?: "default" | "user" | "ja" | "en" | "zh";
};
type __Type340 = {
  path?: never;
  query: __Type339;
  header?: never;
  cookie?: never;
};
type __Type341 = {
  /**
   * success case of preview/app/acl/put
   */
  200: __Type151;
  "4XX": components["responses"]["Error"];
};
type __Type342 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An array listing data of App permissions, in order of priority.
   * The "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.
   */
  "rights": Array<components["schemas"]["PreviewAppAclPutRight"]>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or -1 is specified.
   */
  "revision"?: number;
};
type __Type343 = {
  "application/json": __Type342;
};
type __Type344 = {
  content: __Type343;
};
type __Type345 = {
  "rights"?: Array<components["schemas"]["PreviewAppAclGetRight"]>;
  "revision"?: string;
};
type __Type346 = {
  "application/json": __Type345;
};
type __Type347 = {
  headers: __ResponseHeaders;
  content: __Type346;
};
type __Type348 = {
  /**
   * success case of preview/app/acl/get
   */
  200: __Type347;
  "4XX": components["responses"]["Error"];
};
type __Type349 = {
  /**
   * The App ID
   */
  "app": number;
};
type __Type350 = {
  path?: never;
  query: __Type349;
  header?: never;
  cookie?: never;
};
type __Type351 = {
  "app"?: string;
  "revision"?: string;
};
type __Type352 = {
  "application/json": __Type351;
};
type __Type353 = {
  headers: __ResponseHeaders;
  content: __Type352;
};
type __Type354 = {
  /**
   * success case of preview/app/post
   */
  200: __Type353;
  "4XX": components["responses"]["Error"];
};
type __Type355 = {
  /**
   * The App name.
   * The maximum length is 64 characters.
   */
  "name": string;
  /**
   * The Thread ID of the thread in the Space where the App will be created.
   * *It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.
   */
  "thread"?: number;
  /**
   * The Space ID of where the App will be created.
   */
  "space"?: number;
};
type __Type356 = {
  "application/json": __Type355;
};
type __Type357 = {
  content: __Type356;
};
type __Type358 = {
  "plugins"?: Array<components["schemas"]["PluginsRequiredGetPluginDto"]>;
};
type __Type359 = {
  "application/json": __Type358;
};
type __Type360 = {
  headers: __ResponseHeaders;
  content: __Type359;
};
type __Type361 = {
  /**
   * success case of plugins/required/get
   */
  200: __Type360;
  "4XX": components["responses"]["Error"];
};
type __Type362 = {
  /**
   * The number of plug-ins to skip from the list of required plug-ins.
   * If ignored, this value is 0.
   */
  "offset"?: string;
  /**
   * The maximum number of plug-ins to retrieve.
   * Must be between 1 and 100.
   * The default number is 100.
   */
  "limit"?: string;
};
type __Type363 = {
  "plugins"?: Array<components["schemas"]["PluginsGetPluginDto"]>;
};
type __Type364 = {
  "application/json": __Type363;
};
type __Type365 = {
  headers: __ResponseHeaders;
  content: __Type364;
};
type __Type366 = {
  /**
   * success case of plugins/get
   */
  200: __Type365;
  "4XX": components["responses"]["Error"];
};
type __Type367 = {
  /**
   * The number of plug-ins to skip from the list of installed plug-ins.
   * If ignored, this value is 0.
   */
  "offset"?: string;
  /**
   * The maximum number of plug-ins to retrieve.
   * Must be between 1 and 100.
   * The default number is 100.
   */
  "limit"?: string;
  /**
   * The plug-in ids. The maximum limit of ids that can be specified is 100.
   * If `null` or an empty array is specified, this parameter will be ignored, and a list of plug-ins will be returned.
   */
  "ids"?: Array<string>;
};
type __Type368 = {
  "apps"?: Array<components["schemas"]["PluginAppsGetAppDto"]>;
};
type __Type369 = {
  "application/json": __Type368;
};
type __Type370 = {
  headers: __ResponseHeaders;
  content: __Type369;
};
type __Type371 = {
  /**
   * success case of plugin/apps/get
   */
  200: __Type370;
  "4XX": components["responses"]["Error"];
};
type __Type372 = {
  /**
   * The number of plug-ins to skip from the list of plug-ins.
   * If ignored, this value is 0.
   */
  "offset"?: string;
  /**
   * The maximum number of plug-ins to retrieve.
   * Must be between 1 and 500.
   * The default number is 100.
   */
  "limit"?: string;
  /**
   * The ID of the plug-in.
   */
  "id": string;
};
type __Type373 = {
  "id"?: string;
  "version"?: string;
};
type __Type374 = {
  "application/json": __Type373;
};
type __Type375 = {
  headers: __ResponseHeaders;
  content: __Type374;
};
type __Type376 = {
  /**
   * success case of plugin/put
   */
  200: __Type375;
  "4XX": components["responses"]["Error"];
};
type __Type377 = {
  /**
   * The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:
   * [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)
   */
  "fileKey": string;
  /**
   * The ID of the plug-in to be updated.
   */
  "id": string;
};
type __Type378 = {
  "application/json": __Type377;
};
type __Type379 = {
  content: __Type378;
};
type __Type380 = {
  /**
   * success case of plugin/post
   */
  200: __Type375;
  "4XX": components["responses"]["Error"];
};
type __Type381 = {
  /**
   * The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:
   * [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)
   */
  "fileKey": string;
};
type __Type382 = {
  "application/json": __Type381;
};
type __Type383 = {
  content: __Type382;
};
type __Type384 = {
  /**
   * success case of plugin/delete
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type385 = {
  /**
   * The ID of the plug-in.
   */
  "id": string;
};
type __Type386 = {
  "application/json": __Type385;
};
type __Type387 = {
  content: __Type386;
};
type __Type388 = {
  /**
   * success case of guests/post
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type389 = {
  /**
   * A list of Guest user data.
   */
  "guests": Array<components["schemas"]["GuestsPostGuestUserForm"]>;
};
type __Type390 = {
  "application/json": __Type389;
};
type __Type391 = {
  content: __Type390;
};
type __Type392 = {
  /**
   * success case of guests/delete
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type393 = {
  /**
   * A list of email addresses of Guest users.
   * Up to 100 Guests can be deleted.
   */
  "guests": Array<string>;
};
type __Type394 = {
  "application/json": __Type393;
};
type __Type395 = {
  content: __Type394;
};
type __Type396 = {
  "properties"?: Array<(
    components["schemas"]["FormGetLayoutProperties"]
    | components["schemas"]["FormGetLabelProperties"]
    | components["schemas"]["FormGetBultinProperties"]
    | components["schemas"]["FormGetCalcSimpleProperties"]
    | components["schemas"]["FormGetDateSimpleProperties"]
    | components["schemas"]["FormGetDatetimeSimpleProperties"]
    | components["schemas"]["FormGetDecimalSimpleProperties"]
    | components["schemas"]["FormGetEditorSimpleProperties"]
    | components["schemas"]["FormGetFileSimpleProperties"]
    | components["schemas"]["FormGetLinkSimpleProperties"]
    | components["schemas"]["FormGetMultipleLineTextSimpleProperties"]
    | components["schemas"]["FormGetMultipleSelectSimpleProperties"]
    | components["schemas"]["FormGetSingleLineTextSimpleProperties"]
    | components["schemas"]["FormGetSingleSelectSimpleProperties"]
    | components["schemas"]["FormGetTimeSimpleProperties"]
    | components["schemas"]["FormGetUserSelectSimpleProperties"]
    | components["schemas"]["FormGetOrganizationSelectSimpleProperties"]
    | components["schemas"]["FormGetGroupSelectSimpleProperties"]
    | components["schemas"]["FormGetLookupSimpleProperties"]
    | components["schemas"]["FormGetReferenceTableLayoutProperties"]
    | components["schemas"]["FormGetSubTableLayoutProperties"]
    | components["schemas"]["FormGetSpacerProperties"]
  ) & (Record<string, unknown>)>;
};
type __Type397 = {
  "application/json": __Type396;
};
type __Type398 = {
  headers: __ResponseHeaders;
  content: __Type397;
};
type __Type399 = {
  /**
   * success case of form/get
   */
  200: __Type398;
  "4XX": components["responses"]["Error"];
};
type __Type400 = {
  "application/json": {
    "fileKey": string;
  };
};
type __Type401 = {
  headers: __ResponseHeaders;
  content: __Type400;
};
type __Type402 = {
  /**
   * success case of file/post
   */
  200: __Type401;
  "4XX": components["responses"]["Error"];
};
type __Type403 = {
  headers: __ResponseHeaders;
  content: {
    "*/*": string;
  };
};
type __Type404 = {
  /**
   * success case of file/get
   */
  200: __Type403;
  "4XX": components["responses"]["Error"];
};
type __Type405 = {
  /**
   * The value that is set on the Attachment field in the response data returned when using the Get Record API.
   */
  "fileKey": string;
};
type __Type406 = {
  /**
   * success case of field/acl/put
   */
  200: __Type115;
  "4XX": components["responses"]["Error"];
};
type __Type407 = {
  /**
   * The App ID.
   */
  "app"?: number;
  /**
   * An array listing data of field permissions. List in order of priority.
   */
  "rights": Array<components["schemas"]["FieldAclPutRight"]>;
  "id"?: number;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or `-1` is specified.
   */
  "revision"?: number;
};
type __Type408 = {
  "application/json": __Type407;
};
type __Type409 = {
  content: __Type408;
};
type __Type410 = {
  "rights": Array<components["schemas"]["FieldAclGetRight"]>;
  "revision"?: string;
};
type __Type411 = {
  "application/json": __Type410;
};
type __Type412 = {
  headers: __ResponseHeaders;
  content: __Type411;
};
type __Type413 = {
  /**
   * success case of field/acl/get
   */
  200: __Type412;
  "4XX": components["responses"]["Error"];
};
type __Type414 = {
  "results": Array<(
    components["schemas"]["BulkRequestPostRecordPostOutputForm"]
    | components["schemas"]["BulkRequestPostRecordPutOutputForm"]
    | components["schemas"]["BulkRequestPostRecordStatusPutOutputForm"]
    | components["schemas"]["BulkRequestPostRecordAssigneesPutOutputForm"]
    | components["schemas"]["BulkRequestPostRecordsDeleteOutputForm"]
    | components["schemas"]["BulkRequestPostRecordsPostOutputForm"]
    | components["schemas"]["BulkRequestPostRecordsPutOutputForm"]
    | components["schemas"]["BulkRequestPostRecordsStatusPutOutputForm"]
  ) & (Record<string, unknown>)>;
};
type __Type415 = {
  "application/json": __Type414;
};
type __Type416 = {
  headers: __ResponseHeaders;
  content: __Type415;
};
type __Type417 = {
  /**
   * success case of bulkRequest/post
   */
  200: __Type416;
  "4XX": components["responses"]["Error"];
};
type __Type418 = {
  /**
   * An array of requests. The maximum number of requests is 20.
   */
  "requests": Array<components["schemas"]["BulkRequestPostRequestForm"]>;
};
type __Type419 = {
  "application/json": __Type418;
};
type __Type420 = {
  content: __Type419;
};
type __Type421 = {
  "apps"?: Array<components["schemas"]["AppsStatisticsGetAppForm"]>;
};
type __Type422 = {
  "application/json": __Type421;
};
type __Type423 = {
  headers: __ResponseHeaders;
  content: __Type422;
};
type __Type424 = {
  /**
   * success case of apps/statistics/get
   */
  200: __Type423;
  "4XX": components["responses"]["Error"];
};
type __Type425 = {
  "apps": Array<components["schemas"]["AppsGetAppWithSpaceIdForm"]>;
};
type __Type426 = {
  "application/json": __Type425;
};
type __Type427 = {
  headers: __ResponseHeaders;
  content: __Type426;
};
type __Type428 = {
  /**
   * success case of apps/get
   */
  200: __Type427;
  "4XX": components["responses"]["Error"];
};
type __Type429 = {
  /**
   * The App Code.
   * Up to 100 App Codes can be specified.
   * Each App Code must be between 1 to 64 characters. An exact match search will be used, and will be case sensitive.
   * If `null` or an empty array is specified, this parameter will be ignored.
   */
  "codes"?: Array<string>;
  /**
   * The number of retrievals that will be skipped.
   * Must be between 0 and 2,147,483,647. If nothing is specified, it will default to 0.
   */
  "offset"?: number;
  /**
   * The App Name or a part of it.
   * Each App Name must be specified within 64 characters.
   * A partial search will be used, and the search will be case insensitive.
   * The localized name of the App in the user's locale will also be included in the search.
   * If `null` or an empty array is specified, this parameter will be ignored.
   */
  "name"?: string;
  /**
   * The number of Apps to retrieve.
   * Must be between 1 and 100.
   * If nothing is specified, it will default to 100.
   */
  "limit"?: number;
  /**
   * The App IDs.
   * Integers from 1 to 9,223,372,036,854,775,807 can be specified.
   * Up to 100 IDs can be specified.
   * If `null` or an empty array is specified, this parameter will be ignored.
   */
  "ids"?: Array<string>;
  /**
   * The Space ID of where the App resides in.
   * Integers from 1 to 9,223,372,036,854,775,807 can be specified.
   * Up to 100 IDs can be specified.
   * If `null` or an empty array is specified, this parameter will be ignored.
   */
  "spaceIds"?: Array<string>;
};
type __Type430 = {
  "views": Record<string, (
    components["schemas"]["AppViewsGetBuiltinListViewOutputForm"]
    | components["schemas"]["AppViewsGetBuiltinCalendarViewOutputForm"]
    | components["schemas"]["AppViewsGetListViewOutputForm"]
    | components["schemas"]["AppViewsGetCalendarViewOutputForm"]
    | components["schemas"]["AppViewsGetCustomViewOutputForm"]
  ) & (Record<string, unknown>)>;
  "revision"?: string;
};
type __Type431 = {
  "application/json": __Type430;
};
type __Type432 = {
  headers: __ResponseHeaders;
  content: __Type431;
};
type __Type433 = {
  /**
   * success case of app/views/get
   */
  200: __Type432;
  "4XX": components["responses"]["Error"];
};
type __Type434 = {
  "enable"?: boolean;
  "actions"?: (Array<components["schemas"]["AppStatusGetActionForm"]>) | null;
  "states"?: (Record<string, components["schemas"]["AppStatusGetStateForm"]>) | null;
  "revision"?: string;
};
type __Type435 = {
  "application/json": __Type434;
};
type __Type436 = {
  headers: __ResponseHeaders;
  content: __Type435;
};
type __Type437 = {
  /**
   * success case of app/status/get
   */
  200: __Type436;
  "4XX": components["responses"]["Error"];
};
type __Type438 = {
  "enableComments": boolean;
  "titleField": components["schemas"]["AppSettingsGetTitleField"];
  "icon": (components["schemas"]["AppSettingsGetIconPresetForm"] | components["schemas"]["AppSettingsGetIconFileForm"]) & (Record<string, unknown>);
  "description": string;
  "enableThumbnails": boolean;
  "enableDuplicateRecord": boolean;
  "revision": string;
  "enableInlineRecordEditing": boolean;
  "enableBulkDeletion": boolean;
  "name": string;
  "theme": (
    "WHITE"
    | "CLIPBOARD"
    | "BINDER"
    | "PENCIL"
    | "CLIPS"
    | "RED"
    | "GREEN"
    | "BLUE"
    | "YELLOW"
    | "BLACK"
  );
  "numberPrecision": components["schemas"]["AppSettingsGetNumberPrecision"];
  "firstMonthOfFiscalYear": string;
};
type __Type439 = {
  "application/json": __Type438;
};
type __Type440 = {
  headers: __ResponseHeaders;
  content: __Type439;
};
type __Type441 = {
  /**
   * success case of app/settings/get
   */
  200: __Type440;
  "4XX": components["responses"]["Error"];
};
type __Type442 = {
  "reports": Record<string, (components["schemas"]["AppReportsGetReport"] | components["schemas"]["AppReportsGetReportWithChartMode"]) & (Record<string, unknown>)>;
  "revision"?: string;
};
type __Type443 = {
  "application/json": __Type442;
};
type __Type444 = {
  headers: __ResponseHeaders;
  content: __Type443;
};
type __Type445 = {
  /**
   * success case of app/reports/get
   */
  200: __Type444;
  "4XX": components["responses"]["Error"];
};
type __Type446 = {
  "plugins"?: Array<components["schemas"]["AppPluginsGetPluginForm"]>;
  "revision"?: string;
};
type __Type447 = {
  "application/json": __Type446;
};
type __Type448 = {
  headers: __ResponseHeaders;
  content: __Type447;
};
type __Type449 = {
  /**
   * success case of app/plugins/get
   */
  200: __Type448;
  "4XX": components["responses"]["Error"];
};
type __Type450 = {
  "timezone"?: (string) | null;
  "notifications": Array<components["schemas"]["AppNotificationsReminderGetNotification"]>;
  "revision"?: string;
};
type __Type451 = {
  "application/json": __Type450;
};
type __Type452 = {
  headers: __ResponseHeaders;
  content: __Type451;
};
type __Type453 = {
  /**
   * success case of app/notifications/reminder/get
   */
  200: __Type452;
  "4XX": components["responses"]["Error"];
};
type __Type454 = {
  "notifications": Array<components["schemas"]["AppNotificationsPerRecordGetNotification"]>;
  "revision"?: string;
};
type __Type455 = {
  "application/json": __Type454;
};
type __Type456 = {
  headers: __ResponseHeaders;
  content: __Type455;
};
type __Type457 = {
  /**
   * success case of app/notifications/perRecord/get
   */
  200: __Type456;
  "4XX": components["responses"]["Error"];
};
type __Type458 = {
  "notifyToCommenter"?: boolean;
  "notifications": Array<components["schemas"]["AppNotificationsGeneralGetNotification"]>;
  "revision"?: string;
};
type __Type459 = {
  "application/json": __Type458;
};
type __Type460 = {
  headers: __ResponseHeaders;
  content: __Type459;
};
type __Type461 = {
  /**
   * success case of app/notifications/general/get
   */
  200: __Type460;
  "4XX": components["responses"]["Error"];
};
type __Type462 = {
  /**
   * success case of app/move/post
   */
  200: __Type18;
  "4XX": components["responses"]["Error"];
};
type __Type463 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * The Space ID of where the App will be moved to.
   * To remove an App from its current space, `null` can be specified.
   */
  "space"?: number;
};
type __Type464 = {
  "application/json": __Type463;
};
type __Type465 = {
  content: __Type464;
};
type __Type466 = {
  "layout": Array<(components["schemas"]["AppFormLayoutGetRow"] | components["schemas"]["AppFormLayoutGetGroupRow"] | components["schemas"]["AppFormLayoutGetSubtableRow"]) & (Record<string, unknown>)>;
  "revision"?: string;
};
type __Type467 = {
  "application/json": __Type466;
};
type __Type468 = {
  headers: __ResponseHeaders;
  content: __Type467;
};
type __Type469 = {
  /**
   * success case of app/form/layout/get
   */
  200: __Type468;
  "4XX": components["responses"]["Error"];
};
type __Type470 = {
  "properties": Record<string, (
    components["schemas"]["AppFormFieldsGetCalcFieldForm"]
    | components["schemas"]["AppFormFieldsGetCategoryFieldForm"]
    | components["schemas"]["AppFormFieldsGetDateFieldForm"]
    | components["schemas"]["AppFormFieldsGetDatetimeFieldForm"]
    | components["schemas"]["AppFormFieldsGetDecimalFieldForm"]
    | components["schemas"]["AppFormFieldsGetEditorFieldForm"]
    | components["schemas"]["AppFormFieldsGetFileFieldForm"]
    | components["schemas"]["AppFormFieldsGetGroupFieldForm"]
    | components["schemas"]["AppFormFieldsGetGroupSelectFieldForm"]
    | components["schemas"]["AppFormFieldsGetLinkFieldForm"]
    | components["schemas"]["AppFormFieldsGetLookupFieldForm"]
    | components["schemas"]["AppFormFieldsGetModifiedAtFieldForm"]
    | components["schemas"]["AppFormFieldsGetModifierFieldForm"]
    | components["schemas"]["AppFormFieldsGetMultipleCheckFieldForm"]
    | components["schemas"]["AppFormFieldsGetMultipleLineTextFieldForm"]
    | components["schemas"]["AppFormFieldsGetMultipleSelectFieldForm"]
    | components["schemas"]["AppFormFieldsGetOrganizationSelectFieldForm"]
    | components["schemas"]["AppFormFieldsGetRecordIdFieldForm"]
    | components["schemas"]["AppFormFieldsGetReferenceTableFieldForm"]
    | components["schemas"]["AppFormFieldsGetSingleCheckFieldForm"]
    | components["schemas"]["AppFormFieldsGetSingleLineTextFieldForm"]
    | components["schemas"]["AppFormFieldsGetSingleSelectFieldForm"]
    | components["schemas"]["AppFormFieldsGetStatusAssigneeFieldForm"]
    | components["schemas"]["AppFormFieldsGetStatusFieldForm"]
    | components["schemas"]["AppFormFieldsGetTableForm"]
    | components["schemas"]["AppFormFieldsGetTimeFieldForm"]
    | components["schemas"]["AppFormFieldsGetUserSelectFieldForm"]
  ) & (Record<string, unknown>)>;
  "revision": string;
};
type __Type471 = {
  "application/json": __Type470;
};
type __Type472 = {
  headers: __ResponseHeaders;
  content: __Type471;
};
type __Type473 = {
  /**
   * success case of app/form/fields/get
   */
  200: __Type472;
  "4XX": components["responses"]["Error"];
};
type __Type474 = {
  "css"?: Array<(components["schemas"]["AppCustomizeGetUrlContentForm"] | components["schemas"]["AppCustomizeGetFileContentForm"]) & (Record<string, unknown>)>;
  "js"?: Array<(components["schemas"]["AppCustomizeGetUrlContentForm"] | components["schemas"]["AppCustomizeGetFileContentForm"]) & (Record<string, unknown>)>;
};
type __Type475 = {
  "desktop"?: __Type474;
  "scope"?: "ALL" | "ADMIN" | "NONE";
  "mobile"?: __Type474;
  "revision": string;
};
type __Type476 = {
  "application/json": __Type475;
};
type __Type477 = {
  headers: __ResponseHeaders;
  content: __Type476;
};
type __Type478 = {
  /**
   * success case of app/customize/get
   */
  200: __Type477;
  "4XX": components["responses"]["Error"];
};
type __Type479 = {
  "content": string;
  "includeInTemplateAndDuplicates"?: boolean;
  "revision"?: string;
};
type __Type480 = {
  "application/json": __Type479;
};
type __Type481 = {
  headers: __ResponseHeaders;
  content: __Type480;
};
type __Type482 = {
  /**
   * success case of app/adminNotes/get
   */
  200: __Type481;
  "4XX": components["responses"]["Error"];
};
type __Type483 = {
  "actions": Record<string, components["schemas"]["AppActionsGetAction"]>;
  "revision"?: string;
};
type __Type484 = {
  "application/json": __Type483;
};
type __Type485 = {
  headers: __ResponseHeaders;
  content: __Type484;
};
type __Type486 = {
  /**
   * success case of app/actions/get
   */
  200: __Type485;
  "4XX": components["responses"]["Error"];
};
type __Type487 = {
  /**
   * success case of app/acl/put
   */
  200: __Type115;
  "4XX": components["responses"]["Error"];
};
type __Type488 = {
  /**
   * The App ID.
   */
  "app": number;
  /**
   * An array listing data of App permissions, in order of priority.
   * The "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.
   */
  "rights": Array<components["schemas"]["AppAclPutRight"]>;
  /**
   * Specify the revision number of the settings that will be deployed.
   * The request will fail if the revision number is not the latest revision.
   * The revision will not be checked if this parameter is ignored, or -1 is specified.
   */
  "revision"?: number;
};
type __Type489 = {
  "application/json": __Type488;
};
type __Type490 = {
  content: __Type489;
};
type __Type491 = {
  "rights": Array<components["schemas"]["AppAclGetRight"]>;
  "revision"?: string;
};
type __Type492 = {
  "application/json": __Type491;
};
type __Type493 = {
  headers: __ResponseHeaders;
  content: __Type492;
};
type __Type494 = {
  /**
   * success case of app/acl/get
   */
  200: __Type493;
  "4XX": components["responses"]["Error"];
};
type __Type495 = {
  "threadId": (string) | null;
  "spaceId": (string) | null;
  "createdAt": string;
  "creator": __Type46;
  "code": string;
  "modifiedAt": string;
  "appId": string;
  "modifier": __Type46;
  "name": string;
  "description": string;
};
type __Type496 = {
  "application/json": __Type495;
};
type __Type497 = {
  headers: __ResponseHeaders;
  content: __Type496;
};
type __Type498 = {
  /**
   * success case of app/get
   */
  200: __Type497;
  "4XX": components["responses"]["Error"];
};
type __Type499 = {
  /**
   * The App ID.
   */
  "id": number;
};
type __Type500 = {
  /**
   * Guest space ID (the number that appears in the space URL /k/#/space/<ID> when the space is open in a browser).
   */
  "guestSpaceId": number;
};
type __Type501 = {
  path: __Type500;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type502 = {
  path: __Type500;
  query?: __Type10;
  header?: never;
  cookie?: never;
};
type __Type503 = {
  path: __Type500;
  query: __Type148;
  header?: never;
  cookie?: never;
};
type __Type504 = {
  path: __Type500;
  query: __Type180;
  header?: never;
  cookie?: never;
};
type __Type505 = {
  path: __Type500;
  query: __Type201;
  header?: never;
  cookie?: never;
};
type __Type506 = {
  path: __Type500;
  query: __Type211;
  header?: never;
  cookie?: never;
};
type __Type507 = {
  path: __Type500;
  query: __Type221;
  header?: never;
  cookie?: never;
};
type __Type508 = {
  path: __Type500;
  query: __Type242;
  header?: never;
  cookie?: never;
};
type __Type509 = {
  path: __Type500;
  query: __Type252;
  header?: never;
  cookie?: never;
};
type __Type510 = {
  path: __Type500;
  query: __Type262;
  header?: never;
  cookie?: never;
};
type __Type511 = {
  path: __Type500;
  query: __Type316;
  header?: never;
  cookie?: never;
};
type __Type512 = {
  path: __Type500;
  query: __Type326;
  header?: never;
  cookie?: never;
};
type __Type513 = {
  path: __Type500;
  query: __Type339;
  header?: never;
  cookie?: never;
};
type __Type514 = {
  path: __Type500;
  query: __Type349;
  header?: never;
  cookie?: never;
};
type __Type515 = {
  "code": string;
  "name"?: string;
};
type __Type516 = {
  /**
   * The code of the entity.
   */
  "code": string;
  /**
   * The entity type of the Space member.
   * - **USER**: User
   * - **Group**: Group
   * - **ORGANIZATION**: Department
   */
  "type": "USER" | "GROUP" | "ORGANIZATION";
};
type __Type517 = {
  "code"?: string;
  "type"?: string;
};
type __Type518 = {
  "size"?: string;
  "name"?: string;
  "fileKey": string;
  "contentType"?: string;
};
type __Type519 = {
  "id"?: number;
  "revision"?: string;
};
type __Type520 = {
  "id"?: number;
  "operation"?: "INSERT" | "UPDATE";
  "revision"?: string;
};
type __Type521 = {
  /**
   * The code of the entity the permissions are granted to.
   * If the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.
   * To specify guest space users, add the string "guest/" before the guest's log in name.
   */
  "code"?: string;
  /**
   * The type of the entity the permissions are granted to.
   * - **USER**: User
   * - **GROUP**: Group
   * - **ORGANIZATION**: Department
   * - **FIELD_ENTITY**: User field
   */
  "type": "USER" | "GROUP" | "ORGANIZATION" | "FIELD_ENTITY";
};
type __Type522 = {
  /**
   * The view permission of the entity.
   * - `true`: Grant view permission
   * - `false`: Deny view permission
   * If ignored, the value is false.
   */
  "viewable"?: boolean;
  /**
   * The edit permission of the entity.
   * - `true`: Grant edit permission
   * - `false`: Deny edit permission
   * If ignored, this value is false.
   * If the entity has no permission to view the record, this value is false.
   */
  "editable"?: boolean;
  /**
   * The delete permission of the entity.
   * - `true`: Grant delete permission
   * - `false`: Deny delete permission
   * If ignored, this value is false.
   * If the entity has no permission to view the record, this value is false.
   */
  "deletable"?: boolean;
  /**
   * The permission inheritance settings of the department the permissions are granted to.
   * - `true`: Permissions are inherited.
   * - `false`: Permissions are not inherited.
   * If ignored, this value is false.
   */
  "includeSubs"?: boolean;
  /**
   * An object containing data of the entity the permissions are granted to.
   */
  "entity": __Type521;
};
type __Type523 = {
  "code"?: string;
  "type"?: "USER" | "GROUP" | "ORGANIZATION" | "FIELD_ENTITY";
};
type __Type524 = {
  "viewable"?: boolean;
  "editable"?: boolean;
  "deletable"?: boolean;
  "includeSubs"?: boolean;
  "entity"?: __Type523;
};
type __Type525 = {
  "noLabel"?: boolean;
  "code"?: string;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "required"?: boolean;
};
type __Type526 = {
  "noLabel"?: boolean;
  "code"?: string;
  "defaultValue"?: (string) | null;
  "defaultExpression"?: (string) | null;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "required"?: boolean;
};
type __Type527 = {
  "elementId"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
};
type __Type528 = {
  "noLabel"?: boolean;
  "code"?: string;
  "defaultValue"?: (string) | null;
  "options"?: Array<string>;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "required"?: boolean;
};
type __Type529 = {
  "noLabel"?: boolean;
  "expression"?: string;
  "code"?: string;
  "defaultValue"?: (string) | null;
  "minLength"?: (number) | null;
  "unique"?: boolean;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "maxLength"?: (number) | null;
  "hideExpression"?: boolean;
  "required"?: boolean;
};
type __Type530 = {
  "noLabel"?: boolean;
  "code"?: string;
  "relatedApp"?: (number) | null;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
};
type __Type531 = {
  "noLabel"?: boolean;
  "code"?: string;
  "defaultValue"?: (Array<string>) | null;
  "options"?: Array<string>;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "required"?: boolean;
};
type __Type532 = {
  "noLabel"?: boolean;
  "code"?: string;
  "defaultValue"?: (string) | null;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "required"?: boolean;
};
type __Type533 = {
  "noLabel"?: boolean;
  "code"?: string;
  "relatedApp"?: (number) | null;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "required"?: boolean;
};
type __Type534 = {
  "noLabel"?: boolean;
  "protocol"?: "WEB" | "CALL" | "MAIL";
  "code"?: string;
  "defaultValue"?: (string) | null;
  "minLength"?: (number) | null;
  "unique"?: boolean;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "maxLength"?: (number) | null;
  "required"?: boolean;
};
type __Type535 = {
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
};
type __Type536 = {
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
};
type __Type537 = {
  "noLabel"?: boolean;
  "code"?: string;
  "maxValue"?: (number) | null;
  "defaultValue"?: (string) | null;
  "unitPosition"?: string;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "required"?: boolean;
  "minValue"?: (number) | null;
  "unit"?: (string) | null;
  "unique"?: boolean;
  "displayScale"?: (number) | null;
  "digit"?: boolean;
};
type __Type538 = {
  "noLabel"?: boolean;
  "code"?: string;
  "defaultValue"?: (string) | null;
  "defaultExpression"?: (string) | null;
  "unique"?: boolean;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "required"?: boolean;
};
type __Type539 = {
  "noLabel"?: boolean;
  "unit"?: (string) | null;
  "expression"?: string;
  "code"?: string;
  "format"?: "NUMBER" | "NUMBER_DIGIT" | "DATETIME" | "DATE" | "TIME" | "HOUR_MINUTE" | "DAY_HOUR_MINUTE";
  "unitPosition"?: string;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
  "displayScale"?: (number) | null;
  "hideExpression"?: boolean;
  "required"?: boolean;
};
type __Type540 = {
  "noLabel"?: boolean;
  "code"?: string;
  "label"?: string;
  "type"?: (
    "LABEL"
    | "SPACER"
    | "HR"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "NUMBER"
    | "CALC"
    | "RICH_TEXT"
    | "FILE"
    | "UPDATED_TIME"
    | "MODIFIER"
    | "CHECK_BOX"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "RECORD_NUMBER"
    | "RADIO_BUTTON"
    | "SINGLE_LINE_TEXT"
    | "DROP_DOWN"
    | "SUBTABLE"
    | "TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
    | "REFERENCE_TABLE"
    | "LINK"
  );
};
type __Type541 = {
  /**
   * The code of the entity the permission is granted to.
   * If the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.
   * To specify guest space users, add the string `guest/` before the guest's log in name.
   */
  "code"?: string;
  /**
   * The type of the entity the permission is granted to.
   * - `USER`: User
   * - `GROUP`: Group
   * - `ORGANIZATION`: Department
   * - `FIELD_ENTITY`: User field
   */
  "type": "USER" | "GROUP" | "ORGANIZATION" | "FIELD_ENTITY";
};
type __Type542 = {
  /**
   * The permission to grant to the entity.
   * - `READ`: Permissions to view only.
   * - `WRITE`: Permissions to view and edit.
   * - `NONE`: No permissions to view and edit
   */
  "accessibility": "WRITE" | "READ" | "NONE";
  /**
   * The permission inheritance settings of the department the permissions are granted to.
   * - `true`: Permissions are inherited.
   * - `false`: Permissions are not inherited.
   * If ignored, this value is false.
   */
  "includeSubs"?: boolean;
  /**
   * An object containing data of the entity the permission is granted to.
   */
  "entity": __Type541;
};
type __Type543 = {
  "accessibility"?: "WRITE" | "READ" | "NONE";
  "includeSubs"?: boolean;
  "entity"?: __Type523;
};
type __Type544 = {
  "name"?: string;
  "index"?: number;
  "id"?: number;
  "sort"?: string;
  "fields"?: Array<string>;
  "type"?: "LIST" | "CALENDAR" | "CUSTOM";
  "filterCond"?: string;
};
type __Type545 = {
  "pager"?: boolean;
  "name"?: string;
  "index"?: number;
  "html"?: string;
  "id"?: number;
  "sort"?: string;
  "type"?: "LIST" | "CALENDAR" | "CUSTOM";
  "filterCond"?: string;
  "device"?: "DESKTOP" | "ANY";
};
type __Type546 = {
  "date"?: string;
  "name"?: string;
  "index"?: number;
  "id"?: number;
  "sort"?: string;
  "title"?: string;
  "type"?: "LIST" | "CALENDAR" | "CUSTOM";
  "filterCond"?: string;
};
type __Type547 = {
  "name"?: string;
  "index"?: number;
  "id"?: number;
  "sort"?: string;
  "fields"?: Array<string>;
  "type"?: "LIST" | "CALENDAR" | "CUSTOM";
  "filterCond"?: string;
  "builtinType"?: "ASSIGNEE";
};
type __Type548 = {
  "date"?: string;
  "name"?: string;
  "index"?: number;
  "id"?: number;
  "sort"?: string;
  "title"?: string;
  "type"?: "LIST" | "CALENDAR" | "CUSTOM";
  "filterCond"?: string;
  "builtinType"?: "ASSIGNEE";
};
type __Type549 = {
  "includeSubs"?: boolean;
  "entity"?: __Type523;
};
type __Type550 = {
  "code"?: (string) | null;
  "type"?: "USER" | "GROUP" | "ORGANIZATION" | "FIELD_ENTITY" | "CREATOR" | "CUSTOM_FIELD";
};
type __Type551 = {
  "includeSubs"?: boolean;
  "entity"?: __Type550;
};
type __Type552 = {
  "code"?: string;
  "selectionMode": "AUTO" | "MANUAL";
};
type __Type553 = {
  "roundingMode"?: "HALF_EVEN" | "UP" | "DOWN";
  "decimalPlaces"?: string;
  "digits"?: string;
};
type __Type554 = {
  "type": "FILE" | "PRESET";
  "key": (
    "APP1"
    | "APP2"
    | "APP3"
    | "APP4"
    | "APP5"
    | "APP6"
    | "APP7"
    | "APP8"
    | "APP9"
    | "APP10"
    | "APP11"
    | "APP12"
    | "APP13"
    | "APP14"
    | "APP15"
    | "APP16"
    | "APP17"
    | "APP18"
    | "APP19"
    | "APP20"
    | "APP21"
    | "APP22"
    | "APP23"
    | "APP24"
    | "APP25"
    | "APP26"
    | "APP27"
    | "APP28"
    | "APP29"
    | "APP30"
    | "APP31"
    | "APP32"
    | "APP33"
    | "APP34"
    | "APP35"
    | "APP36"
    | "APP37"
    | "APP38"
    | "APP39"
    | "APP40"
    | "APP41"
    | "APP42"
    | "APP43"
    | "APP44"
    | "APP45"
    | "APP46"
    | "APP47"
    | "APP48"
    | "APP49"
    | "APP50"
    | "APP51"
    | "APP52"
    | "APP53"
    | "APP54"
    | "APP55"
    | "APP56"
    | "APP57"
    | "APP58"
    | "APP59"
    | "APP60"
    | "APP61"
    | "APP62"
    | "APP63"
    | "APP64"
    | "APP65"
    | "APP66"
    | "APP67"
    | "APP68"
    | "APP69"
    | "APP70"
    | "APP71"
    | "APP72"
    | "APP73"
    | "APP74"
    | "APP75"
    | "APP76"
    | "APP77"
    | "APP78"
    | "APP79"
    | "APP80"
    | "APP81"
    | "APP82"
    | "APP83"
    | "APP84"
    | "APP85"
    | "APP86"
    | "APP87"
    | "APP88"
    | "APP89"
    | "APP90"
  );
};
type __Type555 = {
  "file": __Type518;
  "type": "FILE" | "PRESET";
};
type __Type556 = {
  "by"?: "TOTAL" | "GROUP1" | "GROUP2" | "GROUP3";
  "order"?: "ASC" | "DESC";
};
type __Type557 = {
  "month"?: number;
  "dayOfMonth"?: number;
  "time"?: string;
  "every"?: "YEAR";
};
type __Type558 = {
  "dayOfWeek"?: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
  "time"?: string;
  "every"?: "WEEK";
};
type __Type559 = {
  "dayOfMonth"?: string;
  "pattern"?: "JAN_APR_JUL_OCT" | "FEB_MAY_AUG_NOV" | "MAR_JUN_SEP_DEC";
  "time"?: string;
  "every"?: "QUARTER";
};
type __Type560 = {
  "dayOfMonth"?: string;
  "time"?: string;
  "every"?: "MONTH";
};
type __Type561 = {
  "every"?: "HOUR";
  "minute"?: number;
};
type __Type562 = {
  "time"?: string;
  "every"?: "DAY";
};
type __Type563 = {
  "code"?: string;
  "per"?: "HOUR" | "MINUTE";
};
type __Type564 = {
  "code"?: string;
  "per"?: "YEAR" | "QUARTER" | "MONTH" | "WEEK" | "DAY" | "HOUR" | "MINUTE";
};
type __Type565 = {
  "code"?: string;
  "per"?: "YEAR" | "QUARTER" | "MONTH" | "WEEK" | "DAY";
};
type __Type566 = {
  "code"?: string;
  "type"?: "SUM" | "AVERAGE" | "MAX" | "MIN";
};
type __Type567 = {
  "name"?: string;
  "id"?: string;
  "enabled"?: boolean;
};
type __Type568 = {
  "hoursLater"?: number;
  "code"?: string;
  "daysLater"?: number;
};
type __Type569 = {
  "code"?: string;
  "time"?: string;
  "daysLater"?: number;
};
type __Type570 = {
  "recordEdited"?: boolean;
  "recordAdded"?: boolean;
  "statusChanged"?: boolean;
  "includeSubs"?: boolean;
  "entity"?: __Type523;
  "fileImported"?: boolean;
  "commentAdded"?: boolean;
};
type __Type571 = {
  /**
   * The width of the field in pixels.
   * The width can be set for the following fields:
   * - Attachment
   * - Blank space
   * - Border
   * - Calculated
   * - Check box
   * - Created by
   * - Created datetime
   * - Date and time
   * - Date
   * - Drop-down
   * - Label
   * - Link
   * - Lookup
   * - Multi-choice
   * - Number
   * - Radio button
   * - Record number
   * - Rich text
   * - Text Area
   * - Text
   * - Time
   * - Updated by
   * - Updated datetime
   * - User selection
   */
  "width"?: number;
};
type __Type572 = {
  /**
   * The field code of the field. Ignore, if the field is a Label, Blank space or a Border.
   */
  "code": string;
  /**
   * An object with data of the field's size.
   * Depending on how the field is placed, the field may not become the size that you specified.
   */
  "size"?: __Type571;
  /**
   * The type of field.
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `CREATED_TIME`: Created datetime
   * - `CREATOR`: Created by
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `HR`: Border
   * - `LABEL`: Label
   * - `LINK`: Link
   * - `MODIFIER`: Updated by
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SPACER`: Blank space
   * - `TIME`: Time
   * - `UPDATED_TIME`: Updated datetime
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "HR"
    | "LABEL"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "SPACER"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
  );
};
type __Type573 = {
  /**
   * The height of the field in pixels, excluding the height of the field name.
   * Only the following fields can use this parameter:
   * - Text Area
   * - Rich text
   */
  "innerHeight"?: number;
  /**
   * The width of the field in pixels.
   * The width can be set for the following fields:
   * - Attachment
   * - Blank space
   * - Border
   * - Calculated
   * - Check box
   * - Created by
   * - Created datetime
   * - Date and time
   * - Date
   * - Drop-down
   * - Label
   * - Link
   * - Lookup
   * - Multi-choice
   * - Number
   * - Radio button
   * - Record number
   * - Rich text
   * - Text Area
   * - Text
   * - Time
   * - Updated by
   * - Updated datetime
   * - User selection
   */
  "width"?: number;
};
type __Type574 = {
  /**
   * The field code of the field. Ignore, if the field is a Label, Blank space or a Border.
   */
  "code": string;
  /**
   * An object with data of the field's size.
   * Depending on how the field is placed, the field may not become the size that you specified.
   */
  "size"?: __Type573;
  /**
   * The type of field.
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `CREATED_TIME`: Created datetime
   * - `CREATOR`: Created by
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `HR`: Border
   * - `LABEL`: Label
   * - `LINK`: Link
   * - `MODIFIER`: Updated by
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SPACER`: Blank space
   * - `TIME`: Time
   * - `UPDATED_TIME`: Updated datetime
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "HR"
    | "LABEL"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "SPACER"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
  );
};
type __Type575 = {
  "code": string;
  "size"?: {
    "width"?: number;
  };
  "type": (
    "CALC"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "HR"
    | "LABEL"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "SPACER"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
  );
};
type __Type576 = {
  "width"?: number;
  "height"?: number;
};
type __Type577 = {
  "elementId"?: string;
  "size"?: __Type576;
  "type": (
    "CALC"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "HR"
    | "LABEL"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "SPACER"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
  );
};
type __Type578 = {
  "code": string;
  "type": (
    "CALC"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "HR"
    | "LABEL"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "SPACER"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
  );
};
type __Type579 = {
  "innerHeight"?: number;
  "width"?: number;
};
type __Type580 = {
  "code": string;
  "size"?: __Type579;
  "type": (
    "CALC"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "HR"
    | "LABEL"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "SPACER"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
  );
};
type __Type581 = {
  "elementId"?: string;
  "size"?: {
    "width"?: number;
  };
  "label"?: string;
  "type": (
    "CALC"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "HR"
    | "LABEL"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "SPACER"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
  );
};
type __Type582 = {
  "elementId"?: string;
  "size"?: {
    "width"?: number;
  };
  "type": (
    "CALC"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "HR"
    | "LABEL"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "SPACER"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
    | "ORGANIZATION_SELECT"
    | "GROUP_SELECT"
  );
};
type __Type583 = {
  /**
   * The **Hide field name** option.
   * - `true`: The field's name will be hidden.
   * - `false`: The field's name will be displayed.
   */
  "noLabel"?: boolean;
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128.
   * - Duplicate field codes cannot exist.
   * - `_` is the only symbol that can be used.
   * - Numbers cannot be used to start a field code.
   */
  "code"?: string;
  /**
   * An array listing the preset users for the field.
   */
  "entities"?: Array<components["schemas"]["PreviewAppFormFieldsPutEntityForm"]>;
  /**
   * The default value.
   * For fields that can set multiple default values, specify the value as an array.
   * The `defaultNowValue` will take priority if it also specified.
   * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
   */
  "defaultValue"?: Array<components["schemas"]["PreviewAppFormFieldsPutEntityForm"]>;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `CREATED_TIME`: Created datetime
   * - `CREATOR`: Created by
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MODIFIER`: Updated by
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `UPDATED_TIME`: Updated datetime
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  /**
   * The **Required field** option.
   * - `true`: The field will be a required field.
   * - `false`: The field will not be a required field.
   */
  "required"?: boolean;
};
type __Type584 = {
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128.
   * - Duplicate field codes cannot exist.
   * - `_` is the only symbol that can be used.
   * - Numbers cannot be used to start a field code.
   */
  "code"?: string;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `CREATED_TIME`: Created datetime
   * - `CREATOR`: Created by
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MODIFIER`: Updated by
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `UPDATED_TIME`: Updated datetime
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "enabled"?: boolean;
};
type __Type585 = {
  /**
   * The **Hide field name** option.
   * - `true`: The field's name will be hidden.
   * - `false`: The field's name will be displayed.
   */
  "noLabel"?: boolean;
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128.
   * - Duplicate field codes cannot exist.
   * - `_` is the only symbol that can be used.
   * - Numbers cannot be used to start a field code.
   */
  "code"?: string;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `CREATED_TIME`: Created datetime
   * - `CREATOR`: Created by
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MODIFIER`: Updated by
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `UPDATED_TIME`: Updated datetime
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
};
type __Type586 = {
  /**
   * The **Hide field name** option.
   * - `true`: The field's name will be hidden.
   * - `false`: The field's name will be displayed.
   */
  "noLabel"?: boolean;
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128.
   * - Duplicate field codes cannot exist.
   * - `_` is the only symbol that can be used.
   * - Numbers cannot be used to start a field code.
   */
  "code"?: string;
  /**
   * The default value.
   * For fields that can set multiple default values, specify the value as an array.
   * The `defaultNowValue` will take priority if it also specified.
   * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
   */
  "defaultValue"?: string;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `CREATED_TIME`: Created datetime
   * - `CREATOR`: Created by
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MODIFIER`: Updated by
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `UPDATED_TIME`: Updated datetime
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  /**
   * The **Required field** option.
   * - `true`: The field will be a required field.
   * - `false`: The field will not be a required field.
   */
  "required"?: boolean;
};
type __Type587 = {
  "app"?: number;
  "code"?: string;
};
type __Type588 = {
  /**
   * The **Hide field name** option.
   * - `true`: The field's name will be hidden.
   * - `false`: The field's name will be displayed.
   */
  "noLabel"?: boolean;
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128.
   * - Duplicate field codes cannot exist.
   * - `_` is the only symbol that can be used.
   * - Numbers cannot be used to start a field code.
   */
  "code"?: string;
  /**
   * The default value.
   * For fields that can set multiple default values, specify the value as an array.
   * The `defaultNowValue` will take priority if it also specified.
   * For User/Group/Department fields, an array of objects that include `code` and `type` are required.
   */
  "defaultValue"?: string;
  /**
   * The **Prohibit duplicate values** option.
   * - `true`: Duplicate values will be prohibited.
   * - `false`: Duplicate values will not be prohibited.
   */
  "unique"?: boolean;
  /**
   * The **Default to the record creation date** option.
   * - `true`: The record creation date will be used as the default value.
   * - `false`: The record creation date will not be used as the default value.
   */
  "defaultNowValue"?: boolean;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `CREATED_TIME`: Created datetime
   * - `CREATOR`: Created by
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MODIFIER`: Updated by
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `UPDATED_TIME`: Updated datetime
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  /**
   * The **Required field** option.
   * - `true`: The field will be a required field.
   * - `false`: The field will not be a required field.
   */
  "required"?: boolean;
};
type __Type589 = {
  /**
   * The **Hide field name** option.
   * - `true`: The field's name will be hidden.
   * - `false`: The field's name will be displayed.
   * If ignored, `false` will be set.
   */
  "noLabel"?: boolean;
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128
   * - Duplicate field codes cannot exist
   * - _ is the only symbol that can be used
   * - Numbers cannot be used to start a field code
   */
  "code"?: string;
  /**
   * An array listing the preset users for the User selection, Group selection, and Department selection field.
   */
  "entities"?: Array<components["schemas"]["PreviewAppFormFieldsPostEntityForm"]>;
  /**
   * The default value.
   * For fields that can set multiple default values, specify the value as an array.
   * The `defaultNowValue` will take priority if it is also specified.
   * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
   */
  "defaultValue"?: Array<components["schemas"]["PreviewAppFormFieldsPostEntityForm"]>;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  /**
   * The **Required field** option.
   * - `true`: The field will be a required field.
   * - `false`: The field will not be a required field.
   * If ignored, `false` will be set.
   */
  "required"?: boolean;
};
type __Type590 = {
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128
   * - Duplicate field codes cannot exist
   * - _ is the only symbol that can be used
   * - Numbers cannot be used to start a field code
   */
  "code"?: string;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "enabled"?: boolean;
};
type __Type591 = {
  /**
   * The **Hide field name** option.
   * - `true`: The field's name will be hidden.
   * - `false`: The field's name will be displayed.
   * If ignored, `false` will be set.
   */
  "noLabel"?: boolean;
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128
   * - Duplicate field codes cannot exist
   * - _ is the only symbol that can be used
   * - Numbers cannot be used to start a field code
   */
  "code"?: string;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
};
type __Type592 = {
  /**
   * The **Hide field name** option.
   * - `true`: The field's name will be hidden.
   * - `false`: The field's name will be displayed.
   * If ignored, `false` will be set.
   */
  "noLabel"?: boolean;
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128
   * - Duplicate field codes cannot exist
   * - _ is the only symbol that can be used
   * - Numbers cannot be used to start a field code
   */
  "code"?: string;
  /**
   * The default value.
   * For fields that can set multiple default values, specify the value as an array.
   * The `defaultNowValue` will take priority if it is also specified.
   * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
   */
  "defaultValue"?: string;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  /**
   * The **Required field** option.
   * - `true`: The field will be a required field.
   * - `false`: The field will not be a required field.
   * If ignored, `false` will be set.
   */
  "required"?: boolean;
};
type __Type593 = {
  /**
   * The **Hide field name** option.
   * - `true`: The field's name will be hidden.
   * - `false`: The field's name will be displayed.
   * If ignored, `false` will be set.
   */
  "noLabel"?: boolean;
  /**
   * The field code of the field.
   * Field codes have the following limitations:
   * - The maximum character limit is 128
   * - Duplicate field codes cannot exist
   * - _ is the only symbol that can be used
   * - Numbers cannot be used to start a field code
   */
  "code"?: string;
  /**
   * The default value.
   * For fields that can set multiple default values, specify the value as an array.
   * The `defaultNowValue` will take priority if it is also specified.
   * For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.
   */
  "defaultValue"?: string;
  /**
   * The **Prohibit duplicate values** option.
   * - `true`: Duplicate values will be prohibited.
   * - `false`: Duplicate values will not be prohibited.
   * If ignored, `false` will be set.
   */
  "unique"?: boolean;
  /**
   * The **Default to the record creation date** option.
   * - `true`: The record creation date will be used as the default value.
   * - `false`: The record creation date will not be used as the default value.
   * If ignored, `false` will be set.
   */
  "defaultNowValue"?: boolean;
  /**
   * The field name.
   */
  "label"?: string;
  /**
   * The field type.
   * - `GROUP`: Group
   * - `GROUP_SELECT`: Group selection
   * - `CALC`: Calculated
   * - `CHECK_BOX`: Check box
   * - `DATE`: Date
   * - `DATETIME`: Date and time
   * - `DROP_DOWN`: Drop-down
   * - `FILE`: Attachment
   * - `LINK`: Link
   * - `MULTI_LINE_TEXT`: Text Area
   * - `MULTI_SELECT`: Multi-choice
   * - `NUMBER`: Number
   * - `ORGANIZATION_SELECT`: Department selection
   * - `RADIO_BUTTON`: Radio button
   * - `RECORD_NUMBER`: Record number
   * - `REFERENCE_TABLE`: Related Records
   * - `RICH_TEXT`: Rich text
   * - `SINGLE_LINE_TEXT`: Text
   * - `SUBTABLE`: Table
   * - `TIME`: Time
   * - `USER_SELECT`: User selection
   * For Lookup fields, specify depending on the Key field type it's looking up.
   */
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  /**
   * The **Required field** option.
   * - `true`: The field will be a required field.
   * - `false`: The field will not be a required field.
   * If ignored, `false` will be set.
   */
  "required"?: boolean;
};
type __Type594 = {
  "noLabel"?: boolean;
  "code"?: string;
  "entities"?: Array<components["schemas"]["PreviewAppFormFieldsGetEntityForm"]>;
  "defaultValue"?: Array<components["schemas"]["PreviewAppFormFieldsGetEntityForm"]>;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "required"?: boolean;
};
type __Type595 = {
  "noLabel"?: boolean;
  "code"?: string;
  "defaultValue"?: string;
  "defaultNowValue"?: boolean;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "required"?: boolean;
};
type __Type596 = {
  "code"?: string;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "enabled"?: boolean;
};
type __Type597 = {
  "noLabel"?: boolean;
  "expression"?: string;
  "code"?: string;
  "defaultValue"?: string;
  "minLength"?: number;
  "unique"?: boolean;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "maxLength"?: number;
  "hideExpression"?: boolean;
  "required"?: boolean;
};
type __Type598 = {
  "relatedField"?: string;
  "field"?: string;
};
type __Type599 = {
  "noLabel"?: boolean;
  "code"?: string;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "referenceTable"?: ({
    "condition"?: __Type598;
    "size"?: number;
    "relatedApp"?: __Type587;
    "sort"?: string;
    "filterCond"?: string;
    "displayFields"?: Array<string>;
  }) | null;
};
type __Type600 = {
  "noLabel"?: boolean;
  "code"?: string;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
};
type __Type601 = {
  "index": number;
  "label"?: string;
};
type __Type602 = {
  "noLabel"?: boolean;
  "code"?: string;
  "defaultValue"?: string;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "required"?: boolean;
};
type __Type603 = {
  "noLabel"?: boolean;
  "protocol"?: "WEB" | "CALL" | "MAIL";
  "code"?: string;
  "defaultValue"?: string;
  "minLength"?: number;
  "unique"?: boolean;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "maxLength"?: number;
  "required"?: boolean;
};
type __Type604 = {
  "noLabel"?: boolean;
  "code"?: string;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "openGroup"?: boolean;
};
type __Type605 = {
  "noLabel"?: boolean;
  "code"?: string;
  "thumbnailSize"?: number;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "required"?: boolean;
};
type __Type606 = {
  "code": string;
  "type": "USER" | "ORGANIZATION" | "GROUP" | "FUNCTION";
};
type __Type607 = {
  "noLabel"?: boolean;
  "code"?: string;
  "defaultValue"?: string;
  "unique"?: boolean;
  "defaultNowValue"?: boolean;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "required"?: boolean;
};
type __Type608 = {
  "noLabel"?: boolean;
  "code"?: string;
  "entities"?: Array<components["schemas"]["AppFormFieldsGetEntityForm"]>;
  "defaultValue"?: Array<components["schemas"]["AppFormFieldsGetEntityForm"]>;
  "label"?: string;
  "type": (
    "CALC"
    | "CATEGORY"
    | "CHECK_BOX"
    | "CREATED_TIME"
    | "CREATOR"
    | "DATE"
    | "DATETIME"
    | "DROP_DOWN"
    | "FILE"
    | "GROUP"
    | "GROUP_SELECT"
    | "LINK"
    | "MODIFIER"
    | "MULTI_LINE_TEXT"
    | "MULTI_SELECT"
    | "NUMBER"
    | "ORGANIZATION_SELECT"
    | "RADIO_BUTTON"
    | "RECORD_NUMBER"
    | "REFERENCE_TABLE"
    | "RICH_TEXT"
    | "SINGLE_LINE_TEXT"
    | "STATUS"
    | "STATUS_ASSIGNEE"
    | "SUBTABLE"
    | "TIME"
    | "UPDATED_TIME"
    | "USER_SELECT"
  );
  "required"?: boolean;
};
