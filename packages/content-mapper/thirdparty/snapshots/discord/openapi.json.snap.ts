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
    "AccountResponse": {
      "id": string;
      "name": (string | null);
    };
    "ActionRowComponentForMessageRequest": {
      "type": 1;
      "id"?: (number | null);
      "components": (
        [__ArrayItem0]
        | [__ArrayItem0, __ArrayItem0]
        | [__ArrayItem0, __ArrayItem0, __ArrayItem0]
        | [__ArrayItem0, __ArrayItem0, __ArrayItem0, __ArrayItem0]
        | [__ArrayItem0, __ArrayItem0, __ArrayItem0, __ArrayItem0, __ArrayItem0]
      );
    };
    "ActionRowComponentForModalRequest": {
      "type": 1;
      "id"?: (number | null);
      "components": (
        [components["schemas"]["TextInputComponentForModalRequest"]]
        | [components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"]]
        | [components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"]]
        | [components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"]]
        | [components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"], components["schemas"]["TextInputComponentForModalRequest"]]
      );
    };
    "ActionRowComponentResponse": {
      "type": 1;
      "id": number;
      "components": Array<(
        components["schemas"]["ButtonComponentResponse"]
        | components["schemas"]["ChannelSelectComponentResponse"]
        | components["schemas"]["MentionableSelectComponentResponse"]
        | components["schemas"]["RoleSelectComponentResponse"]
        | components["schemas"]["StringSelectComponentResponse"]
        | components["schemas"]["TextInputComponentResponse"]
        | components["schemas"]["UserSelectComponentResponse"]
      )>;
    };
    "ActionTypes": (
      "TYPING_START"
      | "INVITE_CREATE"
      | "INVITE_DELETE"
      | "WEBHOOKS_UPDATE"
      | "CHANNEL_CREATE"
      | "VOICE_CHANNEL_STATUS_UPDATE"
      | "CHANNEL_UPDATE"
      | "CHANNEL_DELETE"
      | "CHANNEL_PINS_UPDATE"
      | "THREAD_CREATE"
      | "THREAD_UPDATE"
      | "THREAD_DELETE"
      | "THREAD_LIST_SYNC"
      | "THREAD_MEMBER_UPDATE"
      | "THREAD_MEMBERS_UPDATE"
      | "GUILD_CREATE"
      | "GUILD_UPDATE"
      | "GUILD_DELETE"
      | "GUILD_EMOJIS_UPDATE"
      | "GUILD_STICKERS_UPDATE"
      | "GUILD_INTEGRATIONS_UPDATE"
      | "GUILD_MEMBER_ADD"
      | "GUILD_MEMBER_UPDATE"
      | "GUILD_MEMBER_REMOVE"
      | "GUILD_BAN_ADD"
      | "GUILD_BAN_REMOVE"
      | "GUILD_ROLE_CREATE"
      | "GUILD_ROLE_UPDATE"
      | "GUILD_ROLE_DELETE"
      | "GUILD_MEMBERS_CHUNK"
      | "MESSAGE_CREATE"
      | "MESSAGE_UPDATE"
      | "MESSAGE_DELETE"
      | "MESSAGE_DELETE_BULK"
      | "MESSAGE_REACTION_ADD"
      | "MESSAGE_REACTION_REMOVE"
      | "MESSAGE_REACTION_REMOVE_ALL"
      | "MESSAGE_REACTION_REMOVE_EMOJI"
      | "USER_UPDATE"
      | "ENTITLEMENT_CREATE"
      | "ENTITLEMENT_UPDATE"
      | "ENTITLEMENT_DELETE"
      | "READY"
      | "RESUMED"
      | "PRESENCE_UPDATE"
      | "VOICE_STATE_UPDATE"
      | "VOICE_SERVER_UPDATE"
      | "LOBBY_MESSAGE_CREATE"
      | "LOBBY_MESSAGE_UPDATE"
      | "LOBBY_MESSAGE_DELETE"
      | "GAME_DIRECT_MESSAGE_CREATE"
      | "GAME_DIRECT_MESSAGE_DELETE"
      | "GAME_DIRECT_MESSAGE_UPDATE"
      | "INTERACTION_CREATE"
      | "INTEGRATION_CREATE"
      | "INTEGRATION_UPDATE"
      | "INTEGRATION_DELETE"
      | "APPLICATION_COMMAND_PERMISSIONS_UPDATE"
      | "APPLICATION_AUTHORIZED"
      | "APPLICATION_DEAUTHORIZED"
      | "STAGE_INSTANCE_CREATE"
      | "STAGE_INSTANCE_UPDATE"
      | "STAGE_INSTANCE_DELETE"
      | "GUILD_AUDIT_LOG_ENTRY_CREATE"
      | "GUILD_SCHEDULED_EVENT_CREATE"
      | "GUILD_SCHEDULED_EVENT_UPDATE"
      | "GUILD_SCHEDULED_EVENT_DELETE"
      | "GUILD_SCHEDULED_EVENT_USER_ADD"
      | "GUILD_SCHEDULED_EVENT_USER_REMOVE"
      | "AUTO_MODERATION_RULE_CREATE"
      | "AUTO_MODERATION_RULE_UPDATE"
      | "AUTO_MODERATION_RULE_DELETE"
      | "AUTO_MODERATION_ACTION_EXECUTION"
      | "GUILD_SOUNDBOARD_SOUNDS_UPDATE"
      | "GUILD_SOUNDBOARD_SOUND_CREATE"
      | "GUILD_SOUNDBOARD_SOUND_UPDATE"
      | "GUILD_SOUNDBOARD_SOUND_DELETE"
      | "QUEST_USER_ENROLLMENT"
      | "RATE_LIMITED"
    ) & (string);
    "ActivitiesAttachmentResponse": {
      "attachment": components["schemas"]["AttachmentResponse"];
    };
    "ActivityActionTypes": (
      1
      | 2
      | 3
      | 5
      | 6
    ) & (number);
    "ActivityInstanceCallbackResponse": {
      "id": string;
    };
    "AfkTimeouts": (
      60
      | 300
      | 900
      | 1800
      | 3600
    ) & (number);
    "AllowedMentionTypes": ("users" | "roles" | "everyone") & (string);
    "ApplicationCommandAttachmentOption": {
      "type": 11;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
      "file_types"?: ((
        []
        | [string]
        | [string, string]
        | [string, string, string]
        | [string, string, string, string]
        | [string, string, string, string, string]
        | [string, string, string, string, string, string]
        | [string, string, string, string, string, string, string]
        | [string, string, string, string, string, string, string, string]
        | [string, string, string, string, string, string, string, string, string]
        | [string, string, string, string, string, string, string, string, string, string]
      ) | null);
    };
    "ApplicationCommandAttachmentOptionResponse": {
      "type": 11;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
      "file_types"?: Array<string>;
    };
    "ApplicationCommandAutocompleteCallbackRequest": {
      "type": 8;
      "data": (components["schemas"]["InteractionApplicationCommandAutocompleteCallbackIntegerData"] | components["schemas"]["InteractionApplicationCommandAutocompleteCallbackNumberData"] | components["schemas"]["InteractionApplicationCommandAutocompleteCallbackStringData"]);
    };
    "ApplicationCommandBooleanOption": {
      "type": 5;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
    };
    "ApplicationCommandBooleanOptionResponse": {
      "type": 5;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
    };
    "ApplicationCommandChannelOption": {
      "type": 7;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
      "channel_types"?: (Array<components["schemas"]["ChannelTypes"]> | null);
    };
    "ApplicationCommandChannelOptionResponse": {
      "type": 7;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
      "channel_types"?: Array<components["schemas"]["ChannelTypes"]>;
    };
    "ApplicationCommandCreateRequest": {
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description"?: (string | null);
      "description_localizations"?: (Record<string, string> | null);
      "options"?: (Array<(
        components["schemas"]["ApplicationCommandAttachmentOption"]
        | components["schemas"]["ApplicationCommandBooleanOption"]
        | components["schemas"]["ApplicationCommandChannelOption"]
        | components["schemas"]["ApplicationCommandIntegerOption"]
        | components["schemas"]["ApplicationCommandMentionableOption"]
        | components["schemas"]["ApplicationCommandNumberOption"]
        | components["schemas"]["ApplicationCommandRoleOption"]
        | components["schemas"]["ApplicationCommandStringOption"]
        | components["schemas"]["ApplicationCommandSubcommandGroupOption"]
        | components["schemas"]["ApplicationCommandSubcommandOption"]
        | components["schemas"]["ApplicationCommandUserOption"]
      )> | null);
      "default_member_permissions"?: (number | null);
      "dm_permission"?: (boolean | null);
      "contexts"?: (([0] | [1] | [2] | [0, 1] | [0, 2] | [1, 0] | [1, 2] | [2, 0] | [2, 1] | [0, 1, 2] | [0, 2, 1] | [1, 0, 2] | [1, 2, 0] | [2, 0, 1] | [2, 1, 0]) | null);
      "integration_types"?: (([0] | [1] | [0, 1] | [1, 0]) | null);
      /**
       * Determines whether the interaction is handled by the app's interactions handler or by Discord
       */
      "handler"?: (null | components["schemas"]["ApplicationCommandHandler"]);
      "type"?: (null | components["schemas"]["ApplicationCommandType"]);
    };
    "ApplicationCommandHandler": (1 | 2) & (number);
    "ApplicationCommandIntegerOption": {
      "type": 4;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
      "autocomplete"?: (boolean | null);
      "choices"?: (Array<components["schemas"]["ApplicationCommandOptionIntegerChoice"]> | null);
      "min_value"?: (null | components["schemas"]["Int53Type"]);
      "max_value"?: (null | components["schemas"]["Int53Type"]);
    };
    "ApplicationCommandIntegerOptionResponse": {
      "type": 4;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
      "autocomplete"?: boolean;
      "choices"?: Array<components["schemas"]["ApplicationCommandOptionIntegerChoiceResponse"]>;
      "min_value"?: components["schemas"]["Int53Type"];
      "max_value"?: components["schemas"]["Int53Type"];
    };
    "ApplicationCommandInteractionMetadataResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": 2;
      "user"?: components["schemas"]["UserResponse"];
      "authorizing_integration_owners": Record<string, components["schemas"]["SnowflakeType"]>;
      "original_response_message_id"?: components["schemas"]["SnowflakeType"];
      "target_user"?: components["schemas"]["UserResponse"];
      "target_message_id"?: components["schemas"]["SnowflakeType"];
    };
    "ApplicationCommandMentionableOption": {
      "type": 9;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
    };
    "ApplicationCommandMentionableOptionResponse": {
      "type": 9;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
    };
    "ApplicationCommandNumberOption": {
      "type": 10;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
      "autocomplete"?: (boolean | null);
      "choices"?: (Array<components["schemas"]["ApplicationCommandOptionNumberChoice"]> | null);
      "min_value"?: (number | null);
      "max_value"?: (number | null);
    };
    "ApplicationCommandNumberOptionResponse": {
      "type": 10;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
      "autocomplete"?: boolean;
      "choices"?: Array<components["schemas"]["ApplicationCommandOptionNumberChoiceResponse"]>;
      "min_value"?: number;
      "max_value"?: number;
    };
    "ApplicationCommandOptionIntegerChoice": {
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "value": components["schemas"]["Int53Type"];
    };
    "ApplicationCommandOptionIntegerChoiceResponse": {
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "value": components["schemas"]["Int53Type"];
    };
    "ApplicationCommandOptionNumberChoice": {
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "value": number;
    };
    "ApplicationCommandOptionNumberChoiceResponse": {
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "value": number;
    };
    "ApplicationCommandOptionStringChoice": {
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "value": string;
    };
    "ApplicationCommandOptionStringChoiceResponse": {
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "value": string;
    };
    "ApplicationCommandOptionType": (
      1
      | 2
      | 3
      | 4
      | 5
      | 6
      | 7
      | 8
      | 9
      | 10
      | 11
    ) & (number);
    "ApplicationCommandPatchRequestPartial": {
      "name"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description"?: (string | null);
      "description_localizations"?: (Record<string, string> | null);
      "options"?: (Array<(
        components["schemas"]["ApplicationCommandAttachmentOption"]
        | components["schemas"]["ApplicationCommandBooleanOption"]
        | components["schemas"]["ApplicationCommandChannelOption"]
        | components["schemas"]["ApplicationCommandIntegerOption"]
        | components["schemas"]["ApplicationCommandMentionableOption"]
        | components["schemas"]["ApplicationCommandNumberOption"]
        | components["schemas"]["ApplicationCommandRoleOption"]
        | components["schemas"]["ApplicationCommandStringOption"]
        | components["schemas"]["ApplicationCommandSubcommandGroupOption"]
        | components["schemas"]["ApplicationCommandSubcommandOption"]
        | components["schemas"]["ApplicationCommandUserOption"]
      )> | null);
      "default_member_permissions"?: (number | null);
      "dm_permission"?: (boolean | null);
      "contexts"?: (([0] | [1] | [2] | [0, 1] | [0, 2] | [1, 0] | [1, 2] | [2, 0] | [2, 1] | [0, 1, 2] | [0, 2, 1] | [1, 0, 2] | [1, 2, 0] | [2, 0, 1] | [2, 1, 0]) | null);
      "integration_types"?: (([0] | [1] | [0, 1] | [1, 0]) | null);
      /**
       * Determines whether the interaction is handled by the app's interactions handler or by Discord
       */
      "handler"?: (null | components["schemas"]["ApplicationCommandHandler"]);
    };
    "ApplicationCommandPermission": __Type172;
    "ApplicationCommandPermissionType": (1 | 2 | 3) & (number);
    "ApplicationCommandResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "application_id": components["schemas"]["SnowflakeType"];
      "version": components["schemas"]["SnowflakeType"];
      "default_member_permissions": (string | null);
      "type": components["schemas"]["ApplicationCommandType"];
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "guild_id"?: components["schemas"]["SnowflakeType"];
      "dm_permission"?: boolean;
      "contexts"?: (([] | [0] | [1] | [2] | [0, 1] | [0, 2] | [1, 0] | [1, 2] | [2, 0] | [2, 1] | [0, 1, 2] | [0, 2, 1] | [1, 0, 2] | [1, 2, 0] | [2, 0, 1] | [2, 1, 0]) | null);
      "integration_types"?: ([] | [0] | [1] | [0, 1] | [1, 0]);
      "options"?: Array<(
        components["schemas"]["ApplicationCommandAttachmentOptionResponse"]
        | components["schemas"]["ApplicationCommandBooleanOptionResponse"]
        | components["schemas"]["ApplicationCommandChannelOptionResponse"]
        | components["schemas"]["ApplicationCommandIntegerOptionResponse"]
        | components["schemas"]["ApplicationCommandMentionableOptionResponse"]
        | components["schemas"]["ApplicationCommandNumberOptionResponse"]
        | components["schemas"]["ApplicationCommandRoleOptionResponse"]
        | components["schemas"]["ApplicationCommandStringOptionResponse"]
        | components["schemas"]["ApplicationCommandSubcommandGroupOptionResponse"]
        | components["schemas"]["ApplicationCommandSubcommandOptionResponse"]
        | components["schemas"]["ApplicationCommandUserOptionResponse"]
      )>;
      "nsfw"?: boolean;
      /**
       * Determines whether the interaction is handled by the app's interactions handler or by Discord
       */
      "handler"?: components["schemas"]["ApplicationCommandHandler"];
    };
    "ApplicationCommandRoleOption": {
      "type": 8;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
    };
    "ApplicationCommandRoleOptionResponse": {
      "type": 8;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
    };
    "ApplicationCommandStringOption": {
      "type": 3;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
      "autocomplete"?: (boolean | null);
      "min_length"?: (number | null);
      "max_length"?: (number | null);
      "choices"?: (Array<components["schemas"]["ApplicationCommandOptionStringChoice"]> | null);
    };
    "ApplicationCommandStringOptionResponse": {
      "type": 3;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
      "autocomplete"?: boolean;
      "choices"?: Array<components["schemas"]["ApplicationCommandOptionStringChoiceResponse"]>;
      "min_length"?: number;
      "max_length"?: number;
    };
    "ApplicationCommandSubcommandGroupOption": {
      "type": 2;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
      "options"?: (Array<components["schemas"]["ApplicationCommandSubcommandOption"]> | null);
    };
    "ApplicationCommandSubcommandGroupOptionResponse": {
      "type": 2;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
      "options"?: Array<components["schemas"]["ApplicationCommandSubcommandOptionResponse"]>;
    };
    "ApplicationCommandSubcommandOption": {
      "type": 1;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
      "options"?: (Array<(
        components["schemas"]["ApplicationCommandAttachmentOption"]
        | components["schemas"]["ApplicationCommandBooleanOption"]
        | components["schemas"]["ApplicationCommandChannelOption"]
        | components["schemas"]["ApplicationCommandIntegerOption"]
        | components["schemas"]["ApplicationCommandMentionableOption"]
        | components["schemas"]["ApplicationCommandNumberOption"]
        | components["schemas"]["ApplicationCommandRoleOption"]
        | components["schemas"]["ApplicationCommandStringOption"]
        | components["schemas"]["ApplicationCommandUserOption"]
      )> | null);
    };
    "ApplicationCommandSubcommandOptionResponse": {
      "type": 1;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
      "options"?: Array<(
        components["schemas"]["ApplicationCommandAttachmentOptionResponse"]
        | components["schemas"]["ApplicationCommandBooleanOptionResponse"]
        | components["schemas"]["ApplicationCommandChannelOptionResponse"]
        | components["schemas"]["ApplicationCommandIntegerOptionResponse"]
        | components["schemas"]["ApplicationCommandMentionableOptionResponse"]
        | components["schemas"]["ApplicationCommandNumberOptionResponse"]
        | components["schemas"]["ApplicationCommandRoleOptionResponse"]
        | components["schemas"]["ApplicationCommandStringOptionResponse"]
        | components["schemas"]["ApplicationCommandUserOptionResponse"]
      )>;
    };
    "ApplicationCommandType": (
      1
      | 2
      | 3
      | 4
    ) & (number);
    "ApplicationCommandUpdateRequest": {
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description"?: (string | null);
      "description_localizations"?: (Record<string, string> | null);
      "options"?: (Array<(
        components["schemas"]["ApplicationCommandAttachmentOption"]
        | components["schemas"]["ApplicationCommandBooleanOption"]
        | components["schemas"]["ApplicationCommandChannelOption"]
        | components["schemas"]["ApplicationCommandIntegerOption"]
        | components["schemas"]["ApplicationCommandMentionableOption"]
        | components["schemas"]["ApplicationCommandNumberOption"]
        | components["schemas"]["ApplicationCommandRoleOption"]
        | components["schemas"]["ApplicationCommandStringOption"]
        | components["schemas"]["ApplicationCommandSubcommandGroupOption"]
        | components["schemas"]["ApplicationCommandSubcommandOption"]
        | components["schemas"]["ApplicationCommandUserOption"]
      )> | null);
      "default_member_permissions"?: (number | null);
      "dm_permission"?: (boolean | null);
      "contexts"?: (([0] | [1] | [2] | [0, 1] | [0, 2] | [1, 0] | [1, 2] | [2, 0] | [2, 1] | [0, 1, 2] | [0, 2, 1] | [1, 0, 2] | [1, 2, 0] | [2, 0, 1] | [2, 1, 0]) | null);
      "integration_types"?: (([0] | [1] | [0, 1] | [1, 0]) | null);
      /**
       * Determines whether the interaction is handled by the app's interactions handler or by Discord
       */
      "handler"?: (null | components["schemas"]["ApplicationCommandHandler"]);
      "type"?: (null | components["schemas"]["ApplicationCommandType"]);
      "id"?: (null | components["schemas"]["SnowflakeType"]);
    };
    "ApplicationCommandUserOption": {
      "type": 6;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: (boolean | null);
    };
    "ApplicationCommandUserOptionResponse": {
      "type": 6;
      "name": string;
      "name_localized"?: string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localized"?: string;
      "description_localizations"?: (Record<string, string> | null);
      "required"?: boolean;
    };
    "ApplicationEventWebhooksStatus": (1 | 2 | 3) & (number);
    "ApplicationExplicitContentFilterTypes": (0 | 1) & (number);
    "ApplicationFormPartial": {
      "description"?: ({
        "default": string;
        "localizations"?: (Record<string, string> | null);
      } | null);
      "icon"?: (string | null);
      "cover_image"?: (string | null);
      "team_id"?: (null | components["schemas"]["SnowflakeType"]);
      "flags"?: (number | null);
      "interactions_endpoint_url"?: (string | null);
      "explicit_content_filter"?: (null | components["schemas"]["ApplicationExplicitContentFilterTypes"]);
      "max_participants"?: (number | null);
      "type"?: (null | components["schemas"]["ApplicationTypes"]);
      "tags"?: ((
        []
        | [string]
        | [string, string]
        | [string, string, string]
        | [string, string, string, string]
        | [string, string, string, string, string]
      ) | null);
      "custom_install_url"?: (string | null);
      "install_params"?: (null | components["schemas"]["ApplicationOAuth2InstallParams"]);
      "role_connections_verification_url"?: (string | null);
      "integration_types_config"?: (NonEmptyObject<Record<string, (null | components["schemas"]["ApplicationIntegrationTypeConfiguration"])>> | null);
      "event_webhooks_status"?: (null | 1 | 2);
      /**
       * Event webhooks URL for the app to receive webhook events
       */
      "event_webhooks_url"?: (string | null);
      "event_webhooks_types"?: (Array<(
        "APPLICATION_AUTHORIZED"
        | "APPLICATION_DEAUTHORIZED"
        | "ENTITLEMENT_CREATE"
        | "ENTITLEMENT_DELETE"
        | "ENTITLEMENT_UPDATE"
        | "GAME_DIRECT_MESSAGE_CREATE"
        | "GAME_DIRECT_MESSAGE_DELETE"
        | "GAME_DIRECT_MESSAGE_UPDATE"
        | "LOBBY_MESSAGE_CREATE"
        | "LOBBY_MESSAGE_DELETE"
        | "LOBBY_MESSAGE_UPDATE"
        | "QUEST_USER_ENROLLMENT"
      )> | null);
    };
    "ApplicationIdentityProviderAuthType": (
      "OIDC"
      | "EPIC_ONLINE_SERVICES_ACCESS_TOKEN"
      | "EPIC_ONLINE_SERVICES_ID_TOKEN"
      | "STEAM_SESSION_TICKET"
      | "UNITY_SERVICES_ID_TOKEN"
      | "DISCORD_BOT_ISSUED_ACCESS_TOKEN"
      | "APPLE_ID_TOKEN"
      | "PLAYSTATION_NETWORK_ID_TOKEN"
    ) & (string);
    "ApplicationIncomingWebhookResponse": {
      "application_id": (null | components["schemas"]["SnowflakeType"]);
      "avatar": (string | null);
      "channel_id": (null | components["schemas"]["SnowflakeType"]);
      "guild_id"?: (null | components["schemas"]["SnowflakeType"]);
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "type": 3;
      "user"?: components["schemas"]["UserResponse"];
    };
    "ApplicationIntegrationType": (0 | 1) & (number);
    "ApplicationIntegrationTypeConfiguration": {
      "oauth2_install_params"?: (null | components["schemas"]["ApplicationOAuth2InstallParams"]);
    };
    "ApplicationIntegrationTypeConfigurationResponse": {
      "oauth2_install_params"?: components["schemas"]["ApplicationOAuth2InstallParamsResponse"];
    };
    "ApplicationOAuth2InstallParams": {
      "scopes"?: (["applications.commands" | "bot", ...Array<"applications.commands" | "bot">] | null);
      "permissions"?: (number | null);
    };
    "ApplicationOAuth2InstallParamsResponse": {
      "scopes": Array<"applications.commands" | "bot">;
      "permissions": string;
    };
    "ApplicationResponse": __Type169;
    "ApplicationRoleConnectionsMetadataItemRequest": {
      "type": components["schemas"]["MetadataItemTypes"];
      "key": string;
      "name": string;
      "name_localizations"?: (Record<string, (string | null)> | null);
      "description": string;
      "description_localizations"?: (Record<string, (string | null)> | null);
    };
    "ApplicationRoleConnectionsMetadataItemResponse": {
      "type": components["schemas"]["MetadataItemTypes"];
      "key": string;
      "name": string;
      "name_localizations"?: (Record<string, string> | null);
      "description": string;
      "description_localizations"?: (Record<string, string> | null);
    };
    "ApplicationTypes": (4) & (number);
    "ApplicationUserRoleConnectionResponse": {
      "platform_name"?: string;
      "platform_username"?: (string | null);
      "metadata"?: Record<string, string>;
    };
    "AttachmentResponse": __Type167;
    "AuditLogActionTypes": (
      1
      | 10
      | 11
      | 12
      | 13
      | 14
      | 15
      | 16
      | 20
      | 21
      | 22
      | 23
      | 24
      | 25
      | 26
      | 27
      | 28
      | 30
      | 31
      | 32
      | 33
      | 40
      | 41
      | 42
      | 50
      | 51
      | 52
      | 60
      | 61
      | 62
      | 72
      | 73
      | 74
      | 75
      | 80
      | 81
      | 82
      | 83
      | 84
      | 85
      | 90
      | 91
      | 92
      | 100
      | 101
      | 102
      | 110
      | 111
      | 112
      | 121
      | 130
      | 131
      | 132
      | 140
      | 141
      | 142
      | 143
      | 144
      | 145
      | 146
      | 150
      | 151
      | 163
      | 164
      | 165
      | 166
      | 167
      | 171
      | 172
      | 180
      | 190
      | 191
      | 192
      | 193
      | 200
      | 201
      | 202
      | 211
    ) & (number);
    "AuditLogEntryResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "action_type": components["schemas"]["AuditLogActionTypes"];
      "user_id": (null | components["schemas"]["SnowflakeType"]);
      "target_id": (null | components["schemas"]["SnowflakeType"]);
      "changes"?: Array<components["schemas"]["AuditLogObjectChangeResponse"]>;
      "options"?: Record<string, string>;
      "reason"?: string;
    };
    "AuditLogObjectChangeResponse": {
      "key": (string | null);
      "new_value"?: unknown;
      "old_value"?: unknown;
    };
    "AuthorType": (
      "user"
      | "bot"
      | "webhook"
      | "-user"
      | "-bot"
      | "-webhook"
    ) & (string);
    "AutomodActionType": (
      1
      | 2
      | 3
      | 4
    ) & (number);
    "AutomodEventType": (1 | 2) & (number);
    "AutomodKeywordPresetType": (1 | 2 | 3) & (number);
    "AutomodTriggerType": (
      1
      | 3
      | 4
      | 5
      | 6
    ) & (number);
    "AvailableLocalesEnum": (
      "ar"
      | "bg"
      | "cs"
      | "da"
      | "de"
      | "el"
      | "en-GB"
      | "en-US"
      | "es-419"
      | "es-ES"
      | "fi"
      | "fr"
      | "he"
      | "hi"
      | "hr"
      | "hu"
      | "id"
      | "it"
      | "ja"
      | "ko"
      | "lt"
      | "nl"
      | "no"
      | "pl"
      | "pt-BR"
      | "ro"
      | "ru"
      | "sv-SE"
      | "th"
      | "tr"
      | "uk"
      | "vi"
      | "zh-CN"
      | "zh-TW"
    ) & (string);
    "BanUserFromGuildRequest": {
      "delete_message_seconds"?: (number | null);
      "delete_message_days"?: (0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | null);
    };
    "BaseCreateMessageCreateRequest": {
      "content"?: (string | null);
      "embeds"?: ((
        []
        | [components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
      ) | null);
      "allowed_mentions"?: (null | components["schemas"]["MessageAllowedMentionsRequest"]);
      "sticker_ids"?: ((
        []
        | [components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
      ) | null);
      "components"?: (Array<(
        components["schemas"]["ActionRowComponentForMessageRequest"]
        | components["schemas"]["ContainerComponentForMessageRequest"]
        | components["schemas"]["FileComponentForMessageRequest"]
        | components["schemas"]["MediaGalleryComponentForMessageRequest"]
        | components["schemas"]["SectionComponentForMessageRequest"]
        | components["schemas"]["SeparatorComponentForMessageRequest"]
        | components["schemas"]["TextDisplayComponentForMessageRequest"]
      )> | null);
      "flags"?: (number | null);
      "attachments"?: ((
        []
        | [components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
      ) | null);
      "poll"?: (null | components["schemas"]["PollCreateRequest"]);
      "shared_client_theme"?: (null | components["schemas"]["CustomClientThemeShareRequest"]);
    };
    "BasicApplicationResponseWithBot": __Type170;
    "BasicGuildMemberResponse": {
      /**
       * the member's guild avatar hash
       */
      "avatar": (string | null);
      /**
       * data for the member's guild avatar decoration
       */
      "avatar_decoration_data"?: (null | components["schemas"]["UserAvatarDecorationResponse"]);
      /**
       * the member's guild banner hash
       */
      "banner": (string | null);
      /**
       * when the user's timeout will expire and the user will be able to communicate in the guild again, null or a time in the past if the user is not timed out
       */
      "communication_disabled_until": (string | null);
      /**
       * guild member flags represented as a bit set, defaults to 0
       */
      "flags": number;
      /**
       * when the user joined the guild
       */
      "joined_at": string;
      /**
       * this user's guild nickname
       */
      "nick": (string | null);
      /**
       * whether the user has not yet passed the guild's Membership Screening requirements
       */
      "pending": boolean;
      /**
       * when the user started boosting the guild
       */
      "premium_since": (string | null);
      /**
       * array of role object ids
       */
      "roles": Array<components["schemas"]["SnowflakeType"]>;
      /**
       * data for the member's collectibles
       */
      "collectibles"?: (null | components["schemas"]["UserCollectiblesResponse"]);
    };
    "BasicMessageResponse": {
      "type": components["schemas"]["MessageType"];
      "content": string;
      "mentions": Array<components["schemas"]["UserResponse"]>;
      "mention_roles": Array<components["schemas"]["SnowflakeType"]>;
      "attachments": Array<components["schemas"]["MessageAttachmentResponse"]>;
      "embeds": Array<components["schemas"]["MessageEmbedResponse"]>;
      "timestamp": string;
      "edited_timestamp": (string | null);
      "flags": number;
      "components": Array<(
        components["schemas"]["ActionRowComponentResponse"]
        | components["schemas"]["ContainerComponentResponse"]
        | components["schemas"]["FileComponentResponse"]
        | components["schemas"]["MediaGalleryComponentResponse"]
        | components["schemas"]["SectionComponentResponse"]
        | components["schemas"]["SeparatorComponentResponse"]
        | components["schemas"]["TextDisplayComponentResponse"]
      )>;
      "stickers"?: Array<(components["schemas"]["GuildStickerResponse"] | components["schemas"]["StandardStickerResponse"])>;
      "sticker_items"?: Array<components["schemas"]["MessageStickerItemResponse"]>;
      "id": components["schemas"]["SnowflakeType"];
      "channel_id": components["schemas"]["SnowflakeType"];
      "author": components["schemas"]["UserResponse"];
      "pinned": boolean;
      "mention_everyone": boolean;
      "tts": boolean;
      "call"?: components["schemas"]["MessageCallResponse"];
      "activity"?: components["schemas"]["MessageActivityResponse"];
      "application"?: components["schemas"]["BasicApplicationResponseWithBot"];
      "application_id"?: components["schemas"]["SnowflakeType"];
      "interaction"?: components["schemas"]["MessageInteractionResponse"];
      "nonce"?: (number | string);
      "webhook_id"?: components["schemas"]["SnowflakeType"];
      "message_reference"?: components["schemas"]["MessageReferenceResponse"];
      "thread"?: components["schemas"]["ThreadResponse"];
      "mention_channels"?: Array<components["schemas"]["MessageMentionChannelResponse"]>;
      "role_subscription_data"?: components["schemas"]["MessageRoleSubscriptionDataResponse"];
      "purchase_notification"?: components["schemas"]["PurchaseNotificationResponse"];
      "position"?: number;
      "resolved"?: components["schemas"]["ResolvedObjectsResponse"];
      "poll"?: components["schemas"]["PollResponse"];
      "shared_client_theme"?: components["schemas"]["CustomClientThemeResponse"];
      "interaction_metadata"?: (components["schemas"]["ApplicationCommandInteractionMetadataResponse"] | components["schemas"]["MessageComponentInteractionMetadataResponse"] | components["schemas"]["ModalSubmitInteractionMetadataResponse"]);
      "message_snapshots"?: Array<components["schemas"]["MessageSnapshotResponse"]>;
      "lobby_member"?: components["schemas"]["MessageLobbyMemberResponse"];
      "actor"?: components["schemas"]["UserResponse"];
    };
    "BlockMessageAction": {
      "type": 1;
      "metadata"?: (null | components["schemas"]["BlockMessageActionMetadata"]);
    };
    "BlockMessageActionMetadata": {
      "custom_message"?: (string | null);
    };
    "BlockMessageActionMetadataResponse": {
      "custom_message"?: string;
    };
    "BlockMessageActionResponse": {
      "type": 1;
      "metadata": components["schemas"]["BlockMessageActionMetadataResponse"];
    };
    "BotAccountPatchRequest": {
      "username": string;
      "avatar"?: (string | null);
      "banner"?: (string | null);
    };
    "BotAddGuildMemberRequest": {
      "nick"?: (string | null);
      "roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "mute"?: (boolean | null);
      "deaf"?: (boolean | null);
      "access_token": string;
      "flags"?: (number | null);
    };
    "BulkBanUsersRequest": {
      "user_ids": Array<components["schemas"]["SnowflakeType"]>;
      "delete_message_seconds"?: (number | null);
    };
    "BulkBanUsersResponse": {
      "banned_users": Array<components["schemas"]["SnowflakeType"]>;
      "failed_users": Array<components["schemas"]["SnowflakeType"]>;
    };
    "BulkLobbyMemberRequest": {
      "id": components["schemas"]["SnowflakeType"];
      "metadata"?: (Record<string, string> | null);
      "flags"?: (null | 1);
      "additional_name"?: (string | null);
      "remove_member"?: (boolean | null);
    };
    "ButtonComponentForMessageRequest": {
      "type": 2;
      "id"?: (number | null);
      "custom_id"?: (string | null);
      "style": components["schemas"]["ButtonStyleTypes"];
      "label"?: (string | null);
      "disabled"?: (boolean | null);
      "url"?: (string | null);
      "sku_id"?: (null | components["schemas"]["SnowflakeType"]);
      "emoji"?: (null | components["schemas"]["ComponentEmojiForRequest"]);
    };
    "ButtonComponentResponse": {
      "type": 2;
      "id": number;
      "custom_id"?: string;
      "style": components["schemas"]["ButtonStyleTypes"];
      "label"?: string;
      "disabled"?: boolean;
      "emoji"?: components["schemas"]["ComponentEmojiResponse"];
      "url"?: (string | null);
      "sku_id"?: components["schemas"]["SnowflakeType"];
    };
    "ButtonStyleTypes": (
      1
      | 2
      | 3
      | 4
      | 5
      | 6
    ) & (number);
    "ByNWeekday": {
      /**
       * The week to reoccur on (1-5, where 5 represents the last week)
       */
      "n": 1 | 2 | 3 | 4 | 5;
      /**
       * The day within the week to reoccur on
       */
      "day": components["schemas"]["RecurrenceRuleWeekdays"];
    };
    "ByNWeekdayResponse": {
      /**
       * The week to reoccur on (1-5, where 5 represents the last week)
       */
      "n": number;
      /**
       * The day within the week to reoccur on
       */
      "day": components["schemas"]["RecurrenceRuleWeekdays"];
    };
    "ChannelFollowerResponse": {
      "channel_id": components["schemas"]["SnowflakeType"];
      "webhook_id": components["schemas"]["SnowflakeType"];
    };
    "ChannelFollowerWebhookResponse": {
      "application_id": (null | components["schemas"]["SnowflakeType"]);
      "avatar": (string | null);
      "channel_id": (null | components["schemas"]["SnowflakeType"]);
      "guild_id"?: (null | components["schemas"]["SnowflakeType"]);
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "type": 2;
      "user"?: components["schemas"]["UserResponse"];
      "source_guild"?: components["schemas"]["WebhookSourceGuildResponse"];
      "source_channel"?: components["schemas"]["WebhookSourceChannelResponse"];
    };
    "ChannelPermissionOverwriteRequest": {
      "id": components["schemas"]["SnowflakeType"];
      "type"?: (null | components["schemas"]["ChannelPermissionOverwrites"]);
      "allow"?: (number | null);
      "deny"?: (number | null);
    };
    "ChannelPermissionOverwriteResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": components["schemas"]["ChannelPermissionOverwrites"];
      "allow": string;
      "deny": string;
    };
    "ChannelPermissionOverwrites": (0 | 1) & (number);
    "ChannelSelectComponentForMessageRequest": __Type174;
    "ChannelSelectComponentForModalRequest": __Type174;
    "ChannelSelectComponentResponse": {
      "type": 8;
      "id": number;
      "custom_id": string;
      "placeholder"?: string;
      "min_values": number;
      "max_values": number;
      "disabled"?: boolean;
      "channel_types"?: Array<components["schemas"]["ChannelTypes"]>;
      "default_values"?: Array<components["schemas"]["ChannelSelectDefaultValueResponse"]>;
    };
    "ChannelSelectDefaultValue": __Type173;
    "ChannelSelectDefaultValueResponse": __Type173;
    "ChannelTypes": (
      1
      | 3
      | 0
      | 2
      | 4
      | 5
      | 10
      | 11
      | 12
      | 13
      | 14
      | 15
    ) & (number);
    "CheckboxComponentForModalRequest": {
      "type": 23;
      "id"?: (number | null);
      "custom_id": string;
      "default"?: (boolean | null);
    };
    "CheckboxGroupComponentForModalRequest": {
      "type": 22;
      "id"?: (number | null);
      "custom_id": string;
      "min_values"?: (number | null);
      "max_values"?: (number | null);
      "required"?: (boolean | null);
      "options": (
        [components["schemas"]["CheckboxGroupOptionForRequest"]]
        | [components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"]]
        | [components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"]]
        | [components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"]]
        | [components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"]]
        | [components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"]]
        | [components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"]]
        | [components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"]]
        | [components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"]]
        | [components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"], components["schemas"]["CheckboxGroupOptionForRequest"]]
      );
    };
    "CheckboxGroupOptionForRequest": __Type164;
    "CommandPermissionResponse": __Type172;
    "CommandPermissionsResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "application_id": components["schemas"]["SnowflakeType"];
      "guild_id": components["schemas"]["SnowflakeType"];
      "permissions": Array<components["schemas"]["CommandPermissionResponse"]>;
    };
    "ComponentEmojiForRequest": {
      "id"?: (null | components["schemas"]["SnowflakeType"]);
      "name": string;
    };
    "ComponentEmojiResponse": {
      "id"?: components["schemas"]["SnowflakeType"];
      "name": string;
      "animated"?: boolean;
    };
    "ConnectedAccountGuildResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "icon": (string | null);
    };
    "ConnectedAccountIntegrationResponse": {
      "id": string;
      "type": components["schemas"]["IntegrationTypes"];
      "account": components["schemas"]["AccountResponse"];
      "guild": components["schemas"]["ConnectedAccountGuildResponse"];
    };
    "ConnectedAccountProviders": (
      "battlenet"
      | "bluesky"
      | "bungie"
      | "ebay"
      | "epicgames"
      | "facebook"
      | "github"
      | "instagram"
      | "letterboxd"
      | "mastodon"
      | "leagueoflegends"
      | "paypal"
      | "playstation"
      | "reddit"
      | "riotgames"
      | "roblox"
      | "skype"
      | "spotify"
      | "steam"
      | "tiktok"
      | "twitch"
      | "twitter"
      | "xbox"
      | "youtube"
      | "domain"
    ) & (string);
    "ConnectedAccountResponse": {
      "id": string;
      "name": (string | null);
      "type": components["schemas"]["ConnectedAccountProviders"];
      "friend_sync": boolean;
      "integrations"?: Array<components["schemas"]["ConnectedAccountIntegrationResponse"]>;
      "show_activity": boolean;
      "two_way_link": boolean;
      "verified": boolean;
      "visibility": components["schemas"]["ConnectedAccountVisibility"];
      "revoked"?: boolean;
    };
    "ConnectedAccountVisibility": (0 | 1) & (number);
    "ContainerComponentForMessageRequest": {
      "type": 17;
      "id"?: (number | null);
      "accent_color"?: (number | null);
      "components": [__ArrayItem1, ...__ArrayItem1[]];
      "spoiler"?: (boolean | null);
    };
    "ContainerComponentResponse": {
      "type": 17;
      "id": number;
      "accent_color": (number | null);
      "components": Array<(
        components["schemas"]["ActionRowComponentResponse"]
        | components["schemas"]["FileComponentResponse"]
        | components["schemas"]["MediaGalleryComponentResponse"]
        | components["schemas"]["SectionComponentResponse"]
        | components["schemas"]["SeparatorComponentResponse"]
        | components["schemas"]["TextDisplayComponentResponse"]
      )>;
      "spoiler": boolean;
    };
    "ContentScanMetadataResponse": {
      "flags": number;
    };
    "CreateEntitlementRequestData": {
      /**
       * ID of the SKU to grant the entitlement to
       */
      "sku_id": components["schemas"]["SnowflakeType"];
      /**
       * ID of the guild or user to grant the entitlement to
       */
      "owner_id": components["schemas"]["SnowflakeType"];
      /**
       * 1 for a guild subscription, 2 for a user subscription
       */
      "owner_type": components["schemas"]["EntitlementOwnerTypes"];
    };
    "CreateForumThreadRequest": {
      "name": string;
      "auto_archive_duration"?: (null | components["schemas"]["ThreadAutoArchiveDuration"]);
      "rate_limit_per_user"?: (number | null);
      "applied_tags"?: ((
        []
        | [components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
      ) | null);
      "message": components["schemas"]["BaseCreateMessageCreateRequest"];
    };
    "CreateGroupDMInviteRequest": {
      "max_age"?: (number | null);
    };
    "CreateGuildChannelRequest": {
      "type"?: (null | 0 | 2 | 4 | 5 | 13 | 14 | 15);
      "name": string;
      "position"?: (number | null);
      "topic"?: (string | null);
      "bitrate"?: (number | null);
      "user_limit"?: (number | null);
      "nsfw"?: (boolean | null);
      "rate_limit_per_user"?: (number | null);
      "parent_id"?: (null | components["schemas"]["SnowflakeType"]);
      "permission_overwrites"?: (Array<components["schemas"]["ChannelPermissionOverwriteRequest"]> | null);
      "rtc_region"?: (string | null);
      "video_quality_mode"?: (null | components["schemas"]["VideoQualityModes"]);
      "default_auto_archive_duration"?: (null | components["schemas"]["ThreadAutoArchiveDuration"]);
      "default_reaction_emoji"?: (null | components["schemas"]["UpdateDefaultReactionEmojiRequest"]);
      "default_thread_rate_limit_per_user"?: (number | null);
      "default_sort_order"?: (null | components["schemas"]["ThreadSortOrder"]);
      "default_forum_layout"?: (null | components["schemas"]["ForumLayout"]);
      "default_tag_setting"?: (null | components["schemas"]["ThreadSearchTagSetting"]);
      "available_tags"?: (Array<(null | components["schemas"]["CreateOrUpdateThreadTagRequest"])> | null);
    };
    "CreateGuildInviteRequest": {
      "max_age"?: (number | null);
      "temporary"?: (boolean | null);
      "max_uses"?: (number | null);
      "unique"?: (boolean | null);
      "target_user_id"?: (null | components["schemas"]["SnowflakeType"]);
      "target_application_id"?: (null | components["schemas"]["SnowflakeType"]);
      "target_type"?: (null | 1 | 2);
      "role_ids"?: (string | Array<components["schemas"]["SnowflakeType"]> | null);
      /**
       * The IDs of the users to target with this invite.
       */
      "target_user_ids"?: (string | Array<components["schemas"]["SnowflakeType"]> | null);
    };
    "CreateMessageInteractionCallbackRequest": {
      "type": 4 | 5;
      "data"?: (null | components["schemas"]["IncomingWebhookInteractionRequest"]);
    };
    "CreateMessageInteractionCallbackResponse": {
      "type": 4;
      "message": components["schemas"]["MessageResponse"];
    };
    "CreateOrUpdateThreadTagRequest": {
      "name": string;
      "emoji_id"?: (null | components["schemas"]["SnowflakeType"]);
      "emoji_name"?: (string | null);
      "moderated"?: (boolean | null);
    };
    "CreatePrivateChannelRequest": {
      "recipient_id"?: (null | components["schemas"]["SnowflakeType"]);
      "access_tokens"?: (Array<string> | null);
      "nicks"?: (Record<string, (string | null)> | null);
    };
    "CreateRoleRequest": __Type156;
    "CreateTextThreadWithMessageRequest": {
      "name": string;
      "auto_archive_duration"?: (null | components["schemas"]["ThreadAutoArchiveDuration"]);
      "rate_limit_per_user"?: (number | null);
    };
    "CreateTextThreadWithoutMessageRequest": {
      "name": string;
      "auto_archive_duration"?: (null | components["schemas"]["ThreadAutoArchiveDuration"]);
      "rate_limit_per_user"?: (number | null);
      "type"?: (null | 10 | 11 | 12);
      "invitable"?: (boolean | null);
    };
    "CreatedThreadResponse": __Type157;
    "CustomClientThemeResponse": {
      "colors": Array<string>;
      "gradient_angle": number;
      "base_mix": number;
      "base_theme": components["schemas"]["MessageShareCustomUserThemeBaseTheme"];
    };
    "CustomClientThemeShareRequest": {
      "colors": (
        [string]
        | [string, string]
        | [string, string, string]
        | [string, string, string, string]
        | [string, string, string, string, string]
      );
      "gradient_angle": number;
      "base_mix": number;
      "base_theme"?: (null | components["schemas"]["MessageShareCustomUserThemeBaseTheme"]);
    };
    "DefaultKeywordListTriggerMetadata": {
      "allow_list"?: (Array<string> | null);
      "presets"?: (([] | [1] | [2] | [3] | [1, 2] | [1, 3] | [2, 1] | [2, 3] | [3, 1] | [3, 2] | [1, 2, 3] | [1, 3, 2] | [2, 1, 3] | [2, 3, 1] | [3, 1, 2] | [3, 2, 1]) | null);
    };
    "DefaultKeywordListTriggerMetadataResponse": {
      "allow_list": Array<string>;
      "presets": ([] | [1] | [2] | [3] | [1, 2] | [1, 3] | [2, 1] | [2, 3] | [3, 1] | [3, 2] | [1, 2, 3] | [1, 3, 2] | [2, 1, 3] | [2, 3, 1] | [3, 1, 2] | [3, 2, 1]);
    };
    "DefaultKeywordListUpsertRequest": {
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem2]
        | [__ArrayItem2, __ArrayItem2]
        | [__ArrayItem2, __ArrayItem2, __ArrayItem2]
        | [__ArrayItem2, __ArrayItem2, __ArrayItem2, __ArrayItem2]
        | [__ArrayItem2, __ArrayItem2, __ArrayItem2, __ArrayItem2, __ArrayItem2]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type": 4;
      "trigger_metadata": components["schemas"]["DefaultKeywordListTriggerMetadata"];
    };
    "DefaultKeywordListUpsertRequestPartial": {
      "name"?: string;
      "event_type"?: components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem3]
        | [__ArrayItem3, __ArrayItem3]
        | [__ArrayItem3, __ArrayItem3, __ArrayItem3]
        | [__ArrayItem3, __ArrayItem3, __ArrayItem3, __ArrayItem3]
        | [__ArrayItem3, __ArrayItem3, __ArrayItem3, __ArrayItem3, __ArrayItem3]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type"?: 4;
      "trigger_metadata"?: components["schemas"]["DefaultKeywordListTriggerMetadata"];
    };
    "DefaultKeywordRuleResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "guild_id": components["schemas"]["SnowflakeType"];
      "creator_id": components["schemas"]["SnowflakeType"];
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions": Array<(
        components["schemas"]["BlockMessageActionResponse"]
        | components["schemas"]["FlagToChannelActionResponse"]
        | components["schemas"]["QuarantineUserActionResponse"]
        | components["schemas"]["UserCommunicationDisabledActionResponse"]
      )>;
      "trigger_type": 4;
      "enabled": boolean;
      "exempt_roles": Array<components["schemas"]["SnowflakeType"]>;
      "exempt_channels": Array<components["schemas"]["SnowflakeType"]>;
      "trigger_metadata": components["schemas"]["DefaultKeywordListTriggerMetadataResponse"];
    };
    "DefaultReactionEmojiResponse": {
      "emoji_id": (null | components["schemas"]["SnowflakeType"]);
      "emoji_name": (string | null);
    };
    "DiscordIntegrationResponse": {
      "type": "discord";
      "name": (string | null);
      "account": components["schemas"]["AccountResponse"];
      "enabled": boolean;
      "id": components["schemas"]["SnowflakeType"];
      "application": components["schemas"]["IntegrationApplicationResponse"];
      "scopes": Array<"applications.commands" | "bot" | "webhook.incoming">;
      "user"?: components["schemas"]["UserResponse"];
    };
    "EmbeddedActivityInstance": {
      "application_id": components["schemas"]["SnowflakeType"];
      "instance_id": string;
      "launch_id": string;
      "location": (components["schemas"]["GuildChannelLocation"] | components["schemas"]["PrivateChannelLocation"]);
      "users": Array<components["schemas"]["SnowflakeType"]>;
    };
    "EmbeddedActivityLocationKind": ("gc" | "pc" | "party") & (string);
    "EmojiResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "user"?: components["schemas"]["UserResponse"];
      "roles": Array<components["schemas"]["SnowflakeType"]>;
      "require_colons": boolean;
      "managed": boolean;
      "animated": boolean;
      "available": boolean;
    };
    "EntitlementOwnerTypes": (1 | 2) & (number);
    "EntitlementResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "sku_id": components["schemas"]["SnowflakeType"];
      "application_id": components["schemas"]["SnowflakeType"];
      "user_id": components["schemas"]["SnowflakeType"];
      "guild_id"?: (null | components["schemas"]["SnowflakeType"]);
      "deleted": boolean;
      "starts_at": (string | null);
      "ends_at": (string | null);
      "type": components["schemas"]["EntitlementTypes"];
      "fulfilled_at"?: (string | null);
      "fulfillment_status"?: (null | components["schemas"]["EntitlementTenantFulfillmentStatusResponse"]);
      "consumed"?: boolean;
      "gifter_user_id"?: (null | components["schemas"]["SnowflakeType"]);
      "parent_id"?: (null | components["schemas"]["SnowflakeType"]);
    };
    "EntitlementTenantFulfillmentStatusResponse": (
      0
      | 1
      | 2
      | 3
      | 4
      | 5
      | 6
      | 7
    ) & (number);
    "EntitlementTypes": (8 | 10) & (number);
    "EntityMetadataExternal": {
      "location": string;
    };
    "EntityMetadataExternalResponse": {
      /**
       * Location of the external event
       */
      "location": string;
    };
    "EntityMetadataStageInstance": Record<string, unknown>;
    "EntityMetadataStageInstanceResponse": Record<string, unknown>;
    "EntityMetadataVoice": Record<string, unknown>;
    "EntityMetadataVoiceResponse": Record<string, unknown>;
    "ExternalConnectionIntegrationResponse": {
      "type": "twitch" | "youtube";
      "name": (string | null);
      "account": components["schemas"]["AccountResponse"];
      "enabled": boolean;
      "id": string;
      "user": components["schemas"]["UserResponse"];
      "revoked"?: boolean;
      "expire_behavior"?: components["schemas"]["IntegrationExpireBehaviorTypes"];
      "expire_grace_period"?: components["schemas"]["IntegrationExpireGracePeriodTypes"];
      "subscriber_count"?: number;
      "synced_at"?: string;
      "role_id"?: (null | components["schemas"]["SnowflakeType"]);
      "syncing"?: boolean;
      "enable_emoticons"?: boolean;
    };
    "ExternalScheduledEventCreateRequest": {
      "name": string;
      "description"?: (string | null);
      "image"?: (string | null);
      "scheduled_start_time": string;
      "scheduled_end_time"?: (string | null);
      "privacy_level": components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "entity_type": 3;
      "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event
       */
      "recurrence_rule"?: (null | components["schemas"]["RecurrenceRule"]);
      "entity_metadata": components["schemas"]["EntityMetadataExternal"];
    };
    "ExternalScheduledEventPatchRequestPartial": {
      "status"?: (null | components["schemas"]["GuildScheduledEventStatuses"]);
      "name"?: string;
      "description"?: (string | null);
      "image"?: (string | null);
      "scheduled_start_time"?: string;
      "scheduled_end_time"?: (string | null);
      "entity_type"?: (null | 3);
      "privacy_level"?: components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event
       */
      "recurrence_rule"?: (null | components["schemas"]["RecurrenceRule"]);
      "entity_metadata"?: components["schemas"]["EntityMetadataExternal"];
    };
    "ExternalScheduledEventResponse": {
      /**
       * ID of the scheduled event
       */
      "id": components["schemas"]["SnowflakeType"];
      /**
       * ID of the guild the scheduled event belongs to
       */
      "guild_id": components["schemas"]["SnowflakeType"];
      /**
       * Name of the scheduled event
       */
      "name": string;
      /**
       * Description of the scheduled event
       */
      "description": (string | null);
      /**
       * Channel ID in which the scheduled event will be hosted, or null if entity type is EXTERNAL
       */
      "channel_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * ID of the user that created the scheduled event
       */
      "creator_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * User that created the scheduled event
       */
      "creator"?: components["schemas"]["UserResponse"];
      /**
       * Cover image hash of the scheduled event
       */
      "image": (string | null);
      /**
       * When the scheduled event will start
       */
      "scheduled_start_time": string;
      /**
       * When the scheduled event will end, or null if no end time
       */
      "scheduled_end_time": (string | null);
      /**
       * Status of the scheduled event
       */
      "status": components["schemas"]["GuildScheduledEventStatuses"];
      /**
       * Type of hosting entity associated with the scheduled event
       */
      "entity_type": 3;
      /**
       * ID of the hosting entity associated with the scheduled event
       */
      "entity_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event, or null if not recurring
       */
      "recurrence_rule": (null | components["schemas"]["RecurrenceRuleResponse"]);
      /**
       * Number of users subscribed to the scheduled event
       */
      "user_count"?: number;
      /**
       * Privacy level of the scheduled event
       */
      "privacy_level": components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "user_rsvp"?: (null | components["schemas"]["ScheduledEventUserResponse"]);
      "guild_scheduled_event_exceptions": Array<components["schemas"]["GuildScheduledEventExceptionResponse"]>;
      "entity_metadata": components["schemas"]["EntityMetadataExternalResponse"];
    };
    "FileComponentForMessageRequest": {
      "type": 13;
      "id"?: (number | null);
      "spoiler"?: (boolean | null);
      "file": components["schemas"]["UnfurledMediaRequestWithAttachmentReferenceRequired"];
    };
    "FileComponentResponse": {
      "type": 13;
      "id": number;
      "file": components["schemas"]["UnfurledMediaResponse"];
      "name": (string | null);
      "size": (number | null);
      "spoiler": boolean;
    };
    "FileUploadComponentForModalRequest": {
      "type": 19;
      "id"?: (number | null);
      "custom_id": string;
      "min_values"?: (number | null);
      "max_values"?: (number | null);
      "required"?: (boolean | null);
      "file_types"?: ((
        []
        | [string]
        | [string, string]
        | [string, string, string]
        | [string, string, string, string]
        | [string, string, string, string, string]
        | [string, string, string, string, string, string]
        | [string, string, string, string, string, string, string]
        | [string, string, string, string, string, string, string, string]
        | [string, string, string, string, string, string, string, string, string]
        | [string, string, string, string, string, string, string, string, string, string]
      ) | null);
    };
    "FlagToChannelAction": {
      "type": 2;
      "metadata": components["schemas"]["FlagToChannelActionMetadata"];
    };
    "FlagToChannelActionMetadata": __Type35;
    "FlagToChannelActionMetadataResponse": __Type35;
    "FlagToChannelActionResponse": {
      "type": 2;
      "metadata": components["schemas"]["FlagToChannelActionMetadataResponse"];
    };
    "ForumLayout": (0 | 1 | 2) & (number);
    "ForumTagResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "moderated": boolean;
      "emoji_id": (null | components["schemas"]["SnowflakeType"]);
      "emoji_name": (string | null);
    };
    "FriendInviteResponse": {
      "type": 2;
      "code": string;
      "inviter"?: components["schemas"]["UserResponse"];
      "max_age"?: number;
      "created_at"?: string;
      "expires_at": (string | null);
      "friends_count"?: number;
      "channel": (null | components["schemas"]["InviteChannelResponse"]);
      "is_contact"?: boolean;
      "uses"?: number;
      "max_uses"?: number;
      "flags"?: number;
    };
    "GatewayBotResponse": {
      "url": string;
      "session_start_limit": components["schemas"]["GatewayBotSessionStartLimitResponse"];
      "shards": number;
    };
    "GatewayBotSessionStartLimitResponse": {
      "max_concurrency": number;
      "remaining": number;
      "reset_after": number;
      "total": number;
    };
    "GatewayResponse": {
      "url": string;
    };
    "GithubAuthor": {
      "username"?: (string | null);
      "name": string;
    };
    "GithubCheckApp": {
      "name": string;
    };
    "GithubCheckPullRequest": {
      "number": number;
    };
    "GithubCheckRun": {
      "conclusion"?: (string | null);
      "name": string;
      "html_url": string;
      "check_suite": components["schemas"]["GithubCheckSuite"];
      "details_url"?: (string | null);
      "output"?: (null | components["schemas"]["GithubCheckRunOutput"]);
      "pull_requests"?: (Array<components["schemas"]["GithubCheckPullRequest"]> | null);
    };
    "GithubCheckRunOutput": {
      "title"?: (string | null);
      "summary"?: (string | null);
    };
    "GithubCheckSuite": {
      "conclusion"?: (string | null);
      "head_branch"?: (string | null);
      "head_sha": string;
      "pull_requests"?: (Array<components["schemas"]["GithubCheckPullRequest"]> | null);
      "app": components["schemas"]["GithubCheckApp"];
    };
    "GithubComment": {
      "id": number;
      "html_url": string;
      "user": components["schemas"]["GithubUser"];
      "commit_id"?: (string | null);
      "body": string;
    };
    "GithubCommit": {
      "id": string;
      "url": string;
      "message": string;
      "author": components["schemas"]["GithubAuthor"];
    };
    "GithubDiscussion": {
      "title": string;
      "number": number;
      "html_url": string;
      "answer_html_url"?: (string | null);
      "body"?: (string | null);
      "user": components["schemas"]["GithubUser"];
    };
    "GithubIssue": {
      "id": number;
      "number": number;
      "html_url": string;
      "user": components["schemas"]["GithubUser"];
      "title": string;
      "body"?: (string | null);
      "pull_request"?: unknown;
    };
    "GithubRelease": {
      "id": number;
      "tag_name": string;
      "html_url": string;
      "author": components["schemas"]["GithubUser"];
    };
    "GithubRepository": {
      "id": number;
      "html_url": string;
      "name": string;
      "full_name": string;
    };
    "GithubReview": {
      "user": components["schemas"]["GithubUser"];
      "body"?: (string | null);
      "html_url": string;
      "state": string;
    };
    "GithubUser": {
      "id": number;
      "login": string;
      "html_url": string;
      "avatar_url": string;
    };
    "GithubWebhook": {
      "action"?: (string | null);
      "ref"?: (string | null);
      "ref_type"?: (string | null);
      "comment"?: (null | components["schemas"]["GithubComment"]);
      "issue"?: (null | components["schemas"]["GithubIssue"]);
      "pull_request"?: (null | components["schemas"]["GithubIssue"]);
      "repository"?: (null | components["schemas"]["GithubRepository"]);
      "forkee"?: (null | components["schemas"]["GithubRepository"]);
      "sender": components["schemas"]["GithubUser"];
      "member"?: (null | components["schemas"]["GithubUser"]);
      "release"?: (null | components["schemas"]["GithubRelease"]);
      "head_commit"?: (null | components["schemas"]["GithubCommit"]);
      "commits"?: (Array<components["schemas"]["GithubCommit"]> | null);
      "forced"?: (boolean | null);
      "compare"?: (string | null);
      "review"?: (null | components["schemas"]["GithubReview"]);
      "check_run"?: (null | components["schemas"]["GithubCheckRun"]);
      "check_suite"?: (null | components["schemas"]["GithubCheckSuite"]);
      "discussion"?: (null | components["schemas"]["GithubDiscussion"]);
      "answer"?: (null | components["schemas"]["GithubComment"]);
    };
    "GroupDMInviteResponse": {
      "type": 1;
      "code": string;
      "inviter"?: components["schemas"]["UserResponse"];
      "max_age"?: number;
      "created_at"?: string;
      "expires_at": (string | null);
      "channel": components["schemas"]["InviteChannelResponse"];
      "approximate_member_count"?: (number | null);
    };
    "GuildAuditLogResponse": {
      "audit_log_entries": Array<components["schemas"]["AuditLogEntryResponse"]>;
      "users": Array<components["schemas"]["UserResponse"]>;
      "integrations": Array<(components["schemas"]["PartialDiscordIntegrationResponse"] | components["schemas"]["PartialExternalConnectionIntegrationResponse"] | components["schemas"]["PartialGuildSubscriptionIntegrationResponse"])>;
      "webhooks": Array<(components["schemas"]["ApplicationIncomingWebhookResponse"] | components["schemas"]["ChannelFollowerWebhookResponse"] | components["schemas"]["GuildIncomingWebhookResponse"])>;
      "guild_scheduled_events": Array<(components["schemas"]["ExternalScheduledEventResponse"] | components["schemas"]["StageScheduledEventResponse"] | components["schemas"]["VoiceScheduledEventResponse"])>;
      "threads": Array<components["schemas"]["ThreadResponse"]>;
      "application_commands": Array<components["schemas"]["ApplicationCommandResponse"]>;
      "auto_moderation_rules": Array<(
        components["schemas"]["DefaultKeywordRuleResponse"]
        | components["schemas"]["KeywordRuleResponse"]
        | components["schemas"]["MLSpamRuleResponse"]
        | components["schemas"]["MentionSpamRuleResponse"]
        | components["schemas"]["UserProfileRuleResponse"]
        | null
      )>;
    };
    "GuildBanResponse": {
      "user": components["schemas"]["UserResponse"];
      "reason": (string | null);
    };
    "GuildChannelLocation": {
      "id": string;
      "kind": "gc";
      "channel_id": components["schemas"]["SnowflakeType"];
      "guild_id": components["schemas"]["SnowflakeType"];
    };
    "GuildChannelResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": 0 | 2 | 4 | 5 | 13 | 14 | 15;
      "last_message_id"?: (null | components["schemas"]["SnowflakeType"]);
      "flags": number;
      "last_pin_timestamp"?: (string | null);
      "guild_id": components["schemas"]["SnowflakeType"];
      "name": string;
      "parent_id"?: (null | components["schemas"]["SnowflakeType"]);
      "rate_limit_per_user"?: number;
      "bitrate"?: number;
      "user_limit"?: number;
      "rtc_region"?: (string | null);
      "video_quality_mode"?: components["schemas"]["VideoQualityModes"];
      "permissions"?: string;
      "topic"?: (string | null);
      "default_auto_archive_duration"?: components["schemas"]["ThreadAutoArchiveDuration"];
      "default_thread_rate_limit_per_user"?: number;
      "position": number;
      "permission_overwrites"?: Array<components["schemas"]["ChannelPermissionOverwriteResponse"]>;
      "nsfw"?: boolean;
      "available_tags"?: Array<components["schemas"]["ForumTagResponse"]>;
      "default_reaction_emoji"?: (null | components["schemas"]["DefaultReactionEmojiResponse"]);
      "default_sort_order"?: (null | components["schemas"]["ThreadSortOrder"]);
      "default_forum_layout"?: components["schemas"]["ForumLayout"];
      "default_tag_setting"?: (null | components["schemas"]["ThreadSearchTagSetting"]);
    };
    "GuildExplicitContentFilterTypes": (0 | 1 | 2) & (number);
    "GuildFeatures": (
      "ANIMATED_BANNER"
      | "ANIMATED_ICON"
      | "APPLICATION_COMMAND_PERMISSIONS_V2"
      | "AUTO_MODERATION"
      | "BANNER"
      | "COMMUNITY"
      | "CREATOR_MONETIZABLE_PROVISIONAL"
      | "CREATOR_STORE_PAGE"
      | "DEVELOPER_SUPPORT_SERVER"
      | "DISCOVERABLE"
      | "FEATURABLE"
      | "INVITES_DISABLED"
      | "INVITE_SPLASH"
      | "MEMBER_VERIFICATION_GATE_ENABLED"
      | "MORE_STICKERS"
      | "NEWS"
      | "PARTNERED"
      | "PREVIEW_ENABLED"
      | "RAID_ALERTS_DISABLED"
      | "PRUNE_REQUIRES_ADMIN"
      | "ROLE_ICONS"
      | "ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE"
      | "ROLE_SUBSCRIPTIONS_ENABLED"
      | "TICKETED_EVENTS_ENABLED"
      | "VANITY_URL"
      | "VERIFIED"
      | "VIP_REGIONS"
      | "WELCOME_SCREEN_ENABLED"
      | "OFFICIAL_GAME_GUILD"
    ) & (string);
    "GuildHomeSettingsResponse": {
      "guild_id": components["schemas"]["SnowflakeType"];
      "enabled": boolean;
      "welcome_message"?: components["schemas"]["WelcomeMessageResponse"];
      "new_member_actions": Array<components["schemas"]["NewMemberActionResponse"]>;
      "resource_channels": Array<components["schemas"]["ResourceChannelResponse"]>;
    };
    "GuildIncidentActionsRequest": {
      /**
       * When invites will be enabled again
       */
      "invites_disabled_until"?: (string | null);
      /**
       * When direct messages will be enabled again
       */
      "dms_disabled_until"?: (string | null);
    };
    "GuildIncidentsDataResponse": {
      /**
       * When invites get enabled again
       */
      "invites_disabled_until": (string | null);
      /**
       * When direct messages get enabled again
       */
      "dms_disabled_until": (string | null);
    };
    "GuildIncomingWebhookResponse": {
      "application_id": (null | components["schemas"]["SnowflakeType"]);
      "avatar": (string | null);
      "channel_id": (null | components["schemas"]["SnowflakeType"]);
      "guild_id"?: (null | components["schemas"]["SnowflakeType"]);
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "type": 1;
      "user"?: components["schemas"]["UserResponse"];
      "token"?: string;
      "url"?: string;
    };
    "GuildInviteResponse": {
      "type": 0;
      "code": string;
      "inviter"?: components["schemas"]["UserResponse"];
      "max_age"?: number;
      "created_at"?: string;
      "expires_at": (string | null);
      "is_contact"?: boolean;
      "flags"?: number;
      "guild": components["schemas"]["InviteGuildResponse"];
      "guild_id": components["schemas"]["SnowflakeType"];
      "channel": components["schemas"]["InviteChannelResponse"];
      "target_type"?: components["schemas"]["InviteTargetTypes"];
      "target_user"?: components["schemas"]["UserResponse"];
      "target_application"?: components["schemas"]["InviteApplicationResponse"];
      "guild_scheduled_event"?: components["schemas"]["ScheduledEventResponse"];
      "target_channel_id"?: components["schemas"]["SnowflakeType"];
      "target_message_id"?: components["schemas"]["SnowflakeType"];
      "uses"?: number;
      "max_uses"?: number;
      "temporary"?: boolean;
      "approximate_member_count"?: (number | null);
      "approximate_presence_count"?: (number | null);
      "is_nickname_changeable"?: boolean;
      "roles"?: (Array<components["schemas"]["InviteGuildRoleResponse"]> | null);
    };
    "GuildJoinRequestApplicationStatus": (
      "STARTED"
      | "SUBMITTED"
      | "REJECTED"
      | "APPROVED"
    ) & (string);
    "GuildJoinRequestResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "created_at": string;
      "reviewed_at": (string | null);
      "application_status": (null | components["schemas"]["GuildJoinRequestApplicationStatus"]);
      /**
       * Reason request was rejected. Only set when application_status is REJECTED
       */
      "rejection_reason": (string | null);
      "guild_id": components["schemas"]["SnowflakeType"];
      "user_id": components["schemas"]["SnowflakeType"];
      "user"?: (null | components["schemas"]["UserResponse"]);
      /**
       * Applicant's responses on join request form
       */
      "form_responses"?: (Array<(
        components["schemas"]["MultipleChoiceFormFieldResponse"]
        | components["schemas"]["ParagraphFormFieldResponse"]
        | components["schemas"]["TermsFormFieldResponse"]
        | components["schemas"]["TextInputFormFieldResponse"]
      )> | null);
      "actioned_by_user"?: (null | components["schemas"]["UserResponse"]);
    };
    "GuildJoinRequestsListResponse": {
      "total"?: number;
      "guild_join_requests"?: Array<components["schemas"]["GuildJoinRequestResponse"]>;
    };
    "GuildMFALevel": (0 | 1) & (number);
    "GuildMemberResponse": {
      /**
       * the member's guild avatar hash
       */
      "avatar": (string | null);
      /**
       * data for the member's guild avatar decoration
       */
      "avatar_decoration_data"?: (null | components["schemas"]["UserAvatarDecorationResponse"]);
      /**
       * the member's guild banner hash
       */
      "banner": (string | null);
      /**
       * when the user's timeout will expire and the user will be able to communicate in the guild again, null or a time in the past if the user is not timed out
       */
      "communication_disabled_until": (string | null);
      /**
       * guild member flags represented as a bit set, defaults to 0
       */
      "flags": number;
      /**
       * when the user joined the guild
       */
      "joined_at": string;
      /**
       * this user's guild nickname
       */
      "nick": (string | null);
      /**
       * whether the user has not yet passed the guild's Membership Screening requirements
       */
      "pending": boolean;
      /**
       * when the user started boosting the guild
       */
      "premium_since": (string | null);
      /**
       * array of role object ids
       */
      "roles": Array<components["schemas"]["SnowflakeType"]>;
      /**
       * data for the member's collectibles
       */
      "collectibles"?: (null | components["schemas"]["UserCollectiblesResponse"]);
      /**
       * the user this guild member represents
       */
      "user": components["schemas"]["UserResponse"];
      /**
       * whether the user is muted in voice channels
       */
      "mute": boolean;
      /**
       * whether the user is deafened in voice channels
       */
      "deaf": boolean;
    };
    "GuildMemberVerificationFormFieldType": (
      "TERMS"
      | "TEXT_INPUT"
      | "PARAGRAPH"
      | "MULTIPLE_CHOICE"
    ) & (string);
    "GuildNSFWContentLevel": (
      0
      | 1
      | 2
      | 3
    ) & (number);
    "GuildOnboardingMode": (0 | 1) & (number);
    "GuildOnboardingResponse": __Type155;
    "GuildPatchRequestPartial": {
      "name"?: string;
      "description"?: (string | null);
      "region"?: (string | null);
      "icon"?: (string | null);
      "verification_level"?: (null | components["schemas"]["VerificationLevels"]);
      "default_message_notifications"?: (null | components["schemas"]["UserNotificationSettings"]);
      "explicit_content_filter"?: (null | components["schemas"]["GuildExplicitContentFilterTypes"]);
      "preferred_locale"?: (null | components["schemas"]["AvailableLocalesEnum"]);
      "afk_timeout"?: (null | components["schemas"]["AfkTimeouts"]);
      "afk_channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      "system_channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      "splash"?: (string | null);
      "banner"?: (string | null);
      "system_channel_flags"?: (number | null);
      "features"?: (Array<(string | null)> | null);
      "discovery_splash"?: (string | null);
      "home_header"?: (string | null);
      "rules_channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      "safety_alerts_channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      "public_updates_channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      "premium_progress_bar_enabled"?: (boolean | null);
    };
    "GuildPreviewResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "icon": (string | null);
      "description": (string | null);
      "home_header": (string | null);
      "splash": (string | null);
      "discovery_splash": (string | null);
      "features": Array<components["schemas"]["GuildFeatures"]>;
      "approximate_member_count": number;
      "approximate_presence_count": number;
      "emojis": Array<components["schemas"]["EmojiResponse"]>;
      "stickers": Array<components["schemas"]["GuildStickerResponse"]>;
    };
    "GuildProductPurchaseResponse": {
      "listing_id": components["schemas"]["SnowflakeType"];
      "product_name": string;
    };
    "GuildPruneResponse": {
      "pruned": (number | null);
    };
    "GuildResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "icon": (string | null);
      "description": (string | null);
      "home_header": (string | null);
      "splash": (string | null);
      "discovery_splash": (string | null);
      "features": Array<components["schemas"]["GuildFeatures"]>;
      "banner": (string | null);
      "owner_id": components["schemas"]["SnowflakeType"];
      "application_id": (null | components["schemas"]["SnowflakeType"]);
      "region": string;
      "afk_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "afk_timeout": components["schemas"]["AfkTimeouts"];
      "system_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "system_channel_flags": number;
      "widget_enabled": boolean;
      "widget_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "verification_level": components["schemas"]["VerificationLevels"];
      "roles": Array<components["schemas"]["GuildRoleResponse"]>;
      "default_message_notifications": components["schemas"]["UserNotificationSettings"];
      "mfa_level": components["schemas"]["GuildMFALevel"];
      "explicit_content_filter": components["schemas"]["GuildExplicitContentFilterTypes"];
      "max_presences": (number | null);
      "max_members": number;
      "max_stage_video_channel_users": number;
      "max_video_channel_users": number;
      "vanity_url_code": (string | null);
      "premium_tier": components["schemas"]["PremiumGuildTiers"];
      "premium_subscription_count": number;
      "preferred_locale": components["schemas"]["AvailableLocalesEnum"];
      "rules_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "safety_alerts_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "public_updates_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "premium_progress_bar_enabled": boolean;
      "premium_progress_bar_enabled_user_updated_at"?: (string | null);
      "nsfw": boolean;
      "nsfw_level": components["schemas"]["GuildNSFWContentLevel"];
      "emojis": Array<components["schemas"]["EmojiResponse"]>;
      "stickers": Array<components["schemas"]["GuildStickerResponse"]>;
      "incidents_data": (null | components["schemas"]["GuildIncidentsDataResponse"]);
    };
    "GuildRoleColorsResponse": __Type171;
    "GuildRoleResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "permissions": string;
      "position": number;
      "color": number;
      "colors": components["schemas"]["GuildRoleColorsResponse"];
      "hoist": boolean;
      "managed": boolean;
      "mentionable": boolean;
      "icon": (string | null);
      "unicode_emoji": (string | null);
      "tags"?: components["schemas"]["GuildRoleTagsResponse"];
      "flags": number;
    };
    "GuildRoleTagsResponse": {
      "premium_subscriber"?: null;
      "bot_id"?: components["schemas"]["SnowflakeType"];
      "integration_id"?: components["schemas"]["SnowflakeType"];
      "subscription_listing_id"?: components["schemas"]["SnowflakeType"];
      "available_for_purchase"?: null;
      "guild_connections"?: null;
    };
    "GuildScheduledEventEntityTypes": (
      0
      | 1
      | 2
      | 3
    ) & (number);
    "GuildScheduledEventExceptionCreateRequest": {
      /**
       * Overridden start time of this occurrence
       */
      "scheduled_start_time"?: (string | null);
      /**
       * Overridden end time of this occurrence
       */
      "scheduled_end_time"?: (string | null);
      /**
       * The original start time of the occurrence to create an exception for
       */
      "original_scheduled_start_time": string;
      /**
       * Whether this occurrence is canceled
       */
      "is_canceled"?: (boolean | null);
    };
    "GuildScheduledEventExceptionPatchRequestPartial": {
      /**
       * Overridden start time of this occurrence
       */
      "scheduled_start_time"?: (string | null);
      /**
       * Overridden end time of this occurrence
       */
      "scheduled_end_time"?: (string | null);
      /**
       * Whether this occurrence is canceled
       */
      "is_canceled"?: (boolean | null);
    };
    "GuildScheduledEventExceptionResponse": {
      /**
       * ID of the scheduled event this exception belongs to
       */
      "event_id": components["schemas"]["SnowflakeType"];
      /**
       * ID of the event exception
       */
      "event_exception_id": components["schemas"]["SnowflakeType"];
      /**
       * Overridden start time of this occurrence
       */
      "scheduled_start_time": (string | null);
      /**
       * Overridden end time of this occurrence
       */
      "scheduled_end_time": (string | null);
      /**
       * Whether this occurrence is canceled
       */
      "is_canceled": boolean;
    };
    "GuildScheduledEventPrivacyLevels": (2) & (number);
    "GuildScheduledEventStatuses": (
      1
      | 2
      | 3
      | 4
    ) & (number);
    "GuildScheduledEventUserResponses": (0 | 1) & (number);
    "GuildSearchResponse": {
      "messages": Array<Array<components["schemas"]["SearchMessageResponse"]>>;
      "doing_deep_historical_index": boolean;
      "total_results": number;
      "threads"?: (Array<components["schemas"]["ThreadResponse"]> | null);
      "members"?: (Array<components["schemas"]["ThreadMemberResponse"]> | null);
      "documents_indexed"?: (number | null);
    };
    "GuildStickerResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "tags": string;
      "type": 2;
      "format_type": (null | components["schemas"]["StickerFormatTypes"]);
      "description": (string | null);
      "available": boolean;
      "guild_id": components["schemas"]["SnowflakeType"];
      "user"?: components["schemas"]["UserResponse"];
    };
    "GuildSubscriptionIntegrationResponse": {
      "type": "guild_subscription";
      "name": (string | null);
      "account": components["schemas"]["AccountResponse"];
      "enabled": boolean;
      "id": components["schemas"]["SnowflakeType"];
    };
    "GuildTemplateChannelResponse": {
      "id": (number | null);
      "type": 0 | 2 | 4 | 15;
      "name": (string | null);
      "position": (number | null);
      "topic": (string | null);
      "bitrate": number;
      "user_limit": number;
      "nsfw": boolean;
      "rate_limit_per_user": number;
      "parent_id": (null | components["schemas"]["SnowflakeType"]);
      "default_auto_archive_duration": (null | components["schemas"]["ThreadAutoArchiveDuration"]);
      "permission_overwrites": Array<components["schemas"]["ChannelPermissionOverwriteResponse"]>;
      "available_tags": (Array<components["schemas"]["GuildTemplateChannelTags"]> | null);
      "template": string;
      "default_reaction_emoji": (null | components["schemas"]["DefaultReactionEmojiResponse"]);
      "default_thread_rate_limit_per_user": (number | null);
      "default_sort_order": (null | components["schemas"]["ThreadSortOrder"]);
      "default_forum_layout": (null | components["schemas"]["ForumLayout"]);
      "default_tag_setting": (null | components["schemas"]["ThreadSearchTagSetting"]);
      "theme_color": (number | null);
    };
    "GuildTemplateChannelTags": {
      "id": (number | null);
      "name": string;
      "emoji_id": (null | components["schemas"]["SnowflakeType"]);
      "emoji_name": (string | null);
      "moderated": (boolean | null);
    };
    "GuildTemplateResponse": {
      "code": string;
      "name": string;
      "description": (string | null);
      "usage_count": number;
      "creator_id": components["schemas"]["SnowflakeType"];
      "creator": (null | components["schemas"]["UserResponse"]);
      "created_at": string;
      "updated_at": string;
      "source_guild_id": components["schemas"]["SnowflakeType"];
      "serialized_source_guild": components["schemas"]["GuildTemplateSnapshotResponse"];
      "is_dirty": (boolean | null);
    };
    "GuildTemplateRoleColorsResponse": __Type171;
    "GuildTemplateRoleResponse": {
      "id": number;
      "name": string;
      "permissions": string;
      "color": number;
      "colors": (null | components["schemas"]["GuildTemplateRoleColorsResponse"]);
      "hoist": boolean;
      "mentionable": boolean;
      "icon": (string | null);
      "unicode_emoji": (string | null);
    };
    "GuildTemplateSnapshotResponse": {
      "name": string;
      "description": (string | null);
      "region": (string | null);
      "verification_level": components["schemas"]["VerificationLevels"];
      "default_message_notifications": components["schemas"]["UserNotificationSettings"];
      "explicit_content_filter": components["schemas"]["GuildExplicitContentFilterTypes"];
      "preferred_locale": components["schemas"]["AvailableLocalesEnum"];
      "afk_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "afk_timeout": components["schemas"]["AfkTimeouts"];
      "system_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "system_channel_flags": number;
      "roles": Array<components["schemas"]["GuildTemplateRoleResponse"]>;
      "channels": Array<components["schemas"]["GuildTemplateChannelResponse"]>;
    };
    "GuildWelcomeChannel": {
      "channel_id": components["schemas"]["SnowflakeType"];
      "description": string;
      "emoji_id"?: (null | components["schemas"]["SnowflakeType"]);
      "emoji_name"?: (string | null);
    };
    "GuildWelcomeScreenChannelResponse": {
      "channel_id": components["schemas"]["SnowflakeType"];
      "description": string;
      "emoji_id": (null | components["schemas"]["SnowflakeType"]);
      "emoji_name": (string | null);
    };
    "GuildWelcomeScreenResponse": {
      "description": (string | null);
      "welcome_channels": Array<components["schemas"]["GuildWelcomeScreenChannelResponse"]>;
    };
    "GuildWithCountsResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "icon": (string | null);
      "description": (string | null);
      "home_header": (string | null);
      "splash": (string | null);
      "discovery_splash": (string | null);
      "features": Array<components["schemas"]["GuildFeatures"]>;
      "banner": (string | null);
      "owner_id": components["schemas"]["SnowflakeType"];
      "application_id": (null | components["schemas"]["SnowflakeType"]);
      "region": string;
      "afk_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "afk_timeout": components["schemas"]["AfkTimeouts"];
      "system_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "system_channel_flags": number;
      "widget_enabled": boolean;
      "widget_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "verification_level": components["schemas"]["VerificationLevels"];
      "roles": Array<components["schemas"]["GuildRoleResponse"]>;
      "default_message_notifications": components["schemas"]["UserNotificationSettings"];
      "mfa_level": components["schemas"]["GuildMFALevel"];
      "explicit_content_filter": components["schemas"]["GuildExplicitContentFilterTypes"];
      "max_presences": (number | null);
      "max_members": number;
      "max_stage_video_channel_users": number;
      "max_video_channel_users": number;
      "vanity_url_code": (string | null);
      "premium_tier": components["schemas"]["PremiumGuildTiers"];
      "premium_subscription_count": number;
      "preferred_locale": components["schemas"]["AvailableLocalesEnum"];
      "rules_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "safety_alerts_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "public_updates_channel_id": (null | components["schemas"]["SnowflakeType"]);
      "premium_progress_bar_enabled": boolean;
      "premium_progress_bar_enabled_user_updated_at"?: (string | null);
      "nsfw": boolean;
      "nsfw_level": components["schemas"]["GuildNSFWContentLevel"];
      "emojis": Array<components["schemas"]["EmojiResponse"]>;
      "stickers": Array<components["schemas"]["GuildStickerResponse"]>;
      "incidents_data": (null | components["schemas"]["GuildIncidentsDataResponse"]);
      "approximate_member_count"?: (number | null);
      "approximate_presence_count"?: (number | null);
    };
    "HasOption": (
      "link"
      | "embed"
      | "file"
      | "image"
      | "video"
      | "sound"
      | "sticker"
      | "poll"
      | "snapshot"
      | "-link"
      | "-embed"
      | "-file"
      | "-image"
      | "-video"
      | "-sound"
      | "-sticker"
      | "-poll"
      | "-snapshot"
    ) & (string);
    "IncomingWebhookInteractionRequest": {
      "content"?: (string | null);
      "embeds"?: ((
        []
        | [components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
      ) | null);
      "allowed_mentions"?: (null | components["schemas"]["MessageAllowedMentionsRequest"]);
      "components"?: (Array<(
        components["schemas"]["ActionRowComponentForMessageRequest"]
        | components["schemas"]["ContainerComponentForMessageRequest"]
        | components["schemas"]["FileComponentForMessageRequest"]
        | components["schemas"]["MediaGalleryComponentForMessageRequest"]
        | components["schemas"]["SectionComponentForMessageRequest"]
        | components["schemas"]["SeparatorComponentForMessageRequest"]
        | components["schemas"]["TextDisplayComponentForMessageRequest"]
      )> | null);
      "attachments"?: ((
        []
        | [components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
      ) | null);
      "poll"?: (null | components["schemas"]["PollCreateRequest"]);
      "tts"?: (boolean | null);
      "flags"?: (number | null);
    };
    "IncomingWebhookRequestPartial": {
      "content"?: (string | null);
      "embeds"?: ((
        []
        | [components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
      ) | null);
      "allowed_mentions"?: (null | components["schemas"]["MessageAllowedMentionsRequest"]);
      "components"?: (Array<(
        components["schemas"]["ActionRowComponentForMessageRequest"]
        | components["schemas"]["ContainerComponentForMessageRequest"]
        | components["schemas"]["FileComponentForMessageRequest"]
        | components["schemas"]["MediaGalleryComponentForMessageRequest"]
        | components["schemas"]["SectionComponentForMessageRequest"]
        | components["schemas"]["SeparatorComponentForMessageRequest"]
        | components["schemas"]["TextDisplayComponentForMessageRequest"]
      )> | null);
      "attachments"?: ((
        []
        | [components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
      ) | null);
      "poll"?: (null | components["schemas"]["PollCreateRequest"]);
      "tts"?: (boolean | null);
      "flags"?: (number | null);
      "username"?: (string | null);
      "avatar_url"?: (string | null);
      "thread_name"?: (string | null);
      "applied_tags"?: ((
        []
        | [components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
      ) | null);
    };
    "IncomingWebhookUpdateForInteractionCallbackRequestPartial": {
      "content"?: (string | null);
      "embeds"?: ((
        []
        | [components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
      ) | null);
      "allowed_mentions"?: (null | components["schemas"]["MessageAllowedMentionsRequest"]);
      "components"?: (Array<(
        components["schemas"]["ActionRowComponentForMessageRequest"]
        | components["schemas"]["ContainerComponentForMessageRequest"]
        | components["schemas"]["FileComponentForMessageRequest"]
        | components["schemas"]["MediaGalleryComponentForMessageRequest"]
        | components["schemas"]["SectionComponentForMessageRequest"]
        | components["schemas"]["SeparatorComponentForMessageRequest"]
        | components["schemas"]["TextDisplayComponentForMessageRequest"]
      )> | null);
      "attachments"?: ((
        []
        | [components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
      ) | null);
      "flags"?: (number | null);
    };
    "IncomingWebhookUpdateRequestPartial": {
      "content"?: (string | null);
      "embeds"?: ((
        []
        | [components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
      ) | null);
      "allowed_mentions"?: (null | components["schemas"]["MessageAllowedMentionsRequest"]);
      "components"?: (Array<(
        components["schemas"]["ActionRowComponentForMessageRequest"]
        | components["schemas"]["ContainerComponentForMessageRequest"]
        | components["schemas"]["FileComponentForMessageRequest"]
        | components["schemas"]["MediaGalleryComponentForMessageRequest"]
        | components["schemas"]["SectionComponentForMessageRequest"]
        | components["schemas"]["SeparatorComponentForMessageRequest"]
        | components["schemas"]["TextDisplayComponentForMessageRequest"]
      )> | null);
      "attachments"?: ((
        []
        | [components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
      ) | null);
      "poll"?: (null | components["schemas"]["PollCreateRequest"]);
      "flags"?: (number | null);
    };
    "Int53Type": number;
    "IntegrationApplicationResponse": __Type170;
    "IntegrationExpireBehaviorTypes": (0 | 1) & (number);
    "IntegrationExpireGracePeriodTypes": (
      1
      | 3
      | 7
      | 14
      | 30
    ) & (number);
    "IntegrationTypes": (
      "discord"
      | "twitch"
      | "youtube"
      | "guild_subscription"
    ) & (string);
    "InteractionApplicationCommandAutocompleteCallbackIntegerData": {
      "choices"?: (Array<(null | components["schemas"]["ApplicationCommandOptionIntegerChoice"])> | null);
    };
    "InteractionApplicationCommandAutocompleteCallbackNumberData": {
      "choices"?: (Array<(null | components["schemas"]["ApplicationCommandOptionNumberChoice"])> | null);
    };
    "InteractionApplicationCommandAutocompleteCallbackStringData": {
      "choices"?: (Array<(null | components["schemas"]["ApplicationCommandOptionStringChoice"])> | null);
    };
    "InteractionCallbackResponse": {
      "interaction": components["schemas"]["InteractionResponse"];
      "resource"?: (components["schemas"]["CreateMessageInteractionCallbackResponse"] | components["schemas"]["LaunchActivityInteractionCallbackResponse"] | components["schemas"]["UpdateMessageInteractionCallbackResponse"]);
    };
    "InteractionCallbackTypes": (
      1
      | 4
      | 5
      | 6
      | 7
      | 8
      | 9
      | 12
      | 13
    ) & (number);
    "InteractionContextType": (0 | 1 | 2) & (number);
    "InteractionResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": components["schemas"]["InteractionTypes"];
      "activity_instance_id"?: (string | null);
      "response_message_id"?: components["schemas"]["SnowflakeType"];
      "response_message_loading"?: boolean;
      "response_message_ephemeral"?: boolean;
      "channel_id"?: components["schemas"]["SnowflakeType"];
      "guild_id"?: components["schemas"]["SnowflakeType"];
    };
    "InteractionTypes": (
      1
      | 2
      | 3
      | 4
      | 5
      | 6
    ) & (number);
    "InviteApplicationResponse": __Type169;
    "InviteChannelRecipientResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "username": string;
      "avatar": (string | null);
    };
    "InviteChannelResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": components["schemas"]["ChannelTypes"];
      "name": (string | null);
      "icon"?: string;
      "nsfw"?: boolean;
      "recipients"?: Array<components["schemas"]["InviteChannelRecipientResponse"]>;
    };
    "InviteGuildResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "splash": (string | null);
      "banner": (string | null);
      "description": (string | null);
      "icon": (string | null);
      "features": Array<components["schemas"]["GuildFeatures"]>;
      "verification_level": (null | components["schemas"]["VerificationLevels"]);
      "vanity_url_code": (string | null);
      "nsfw_level": (null | components["schemas"]["GuildNSFWContentLevel"]);
      "nsfw": (boolean | null);
      "premium_subscription_count": number;
    };
    "InviteGuildRoleResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "position": number;
      "color": number;
      "colors": components["schemas"]["GuildRoleColorsResponse"];
      "icon": (string | null);
      "unicode_emoji": (string | null);
      "permissions"?: string;
    };
    "InviteTargetTypes": (1 | 2 | 3) & (number);
    "InviteTypes": (0 | 1 | 2) & (number);
    "KeywordRuleResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "guild_id": components["schemas"]["SnowflakeType"];
      "creator_id": components["schemas"]["SnowflakeType"];
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions": Array<(
        components["schemas"]["BlockMessageActionResponse"]
        | components["schemas"]["FlagToChannelActionResponse"]
        | components["schemas"]["QuarantineUserActionResponse"]
        | components["schemas"]["UserCommunicationDisabledActionResponse"]
      )>;
      "trigger_type": 1;
      "enabled": boolean;
      "exempt_roles": Array<components["schemas"]["SnowflakeType"]>;
      "exempt_channels": Array<components["schemas"]["SnowflakeType"]>;
      "trigger_metadata": components["schemas"]["KeywordTriggerMetadataResponse"];
    };
    "KeywordTriggerMetadata": __Type154;
    "KeywordTriggerMetadataResponse": __Type153;
    "KeywordUpsertRequest": {
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem4]
        | [__ArrayItem4, __ArrayItem4]
        | [__ArrayItem4, __ArrayItem4, __ArrayItem4]
        | [__ArrayItem4, __ArrayItem4, __ArrayItem4, __ArrayItem4]
        | [__ArrayItem4, __ArrayItem4, __ArrayItem4, __ArrayItem4, __ArrayItem4]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type": 1;
      "trigger_metadata"?: (null | components["schemas"]["KeywordTriggerMetadata"]);
    };
    "KeywordUpsertRequestPartial": {
      "name"?: string;
      "event_type"?: components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem5]
        | [__ArrayItem5, __ArrayItem5]
        | [__ArrayItem5, __ArrayItem5, __ArrayItem5]
        | [__ArrayItem5, __ArrayItem5, __ArrayItem5, __ArrayItem5]
        | [__ArrayItem5, __ArrayItem5, __ArrayItem5, __ArrayItem5, __ArrayItem5]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type"?: 1;
      "trigger_metadata"?: (null | components["schemas"]["KeywordTriggerMetadata"]);
    };
    "LabelComponentForModalRequest": {
      "type": 18;
      "id"?: (number | null);
      "label": string;
      "description"?: (string | null);
      "component": (
        components["schemas"]["ChannelSelectComponentForModalRequest"]
        | components["schemas"]["CheckboxComponentForModalRequest"]
        | components["schemas"]["CheckboxGroupComponentForModalRequest"]
        | components["schemas"]["FileUploadComponentForModalRequest"]
        | components["schemas"]["MentionableSelectComponentForModalRequest"]
        | components["schemas"]["RadioGroupComponentForModalRequest"]
        | components["schemas"]["RoleSelectComponentForModalRequest"]
        | components["schemas"]["StringSelectComponentForModalRequest"]
        | components["schemas"]["TextInputComponentForModalRequest"]
        | components["schemas"]["UserSelectComponentForModalRequest"]
      );
    };
    "LaunchActivityInteractionCallbackRequest": {
      "type": 12;
    };
    "LaunchActivityInteractionCallbackResponse": {
      "type": 12;
      "activity_instance": components["schemas"]["ActivityInstanceCallbackResponse"];
    };
    "ListApplicationEmojisResponse": {
      "items": Array<components["schemas"]["EmojiResponse"]>;
    };
    "ListGuildSoundboardSoundsResponse": {
      "items": Array<components["schemas"]["SoundboardSoundResponse"]>;
    };
    "LobbyGuildInviteResponse": {
      "code": string;
    };
    "LobbyMemberRequest": {
      "id": components["schemas"]["SnowflakeType"];
      "metadata"?: (Record<string, string> | null);
      "flags"?: (null | 1);
      "additional_name"?: (string | null);
    };
    "LobbyMemberResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "metadata": (Record<string, string> | null);
      "flags": number;
      "additional_name"?: string;
    };
    "LobbyMessageResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": components["schemas"]["MessageType"];
      "content": string;
      "lobby_id": components["schemas"]["SnowflakeType"];
      "channel_id": components["schemas"]["SnowflakeType"];
      "author": components["schemas"]["UserResponse"];
      "lobby_member"?: components["schemas"]["MessageLobbyMemberResponse"];
      "metadata"?: Record<string, string>;
      "moderation_metadata"?: Record<string, string>;
      "flags": number;
      "application_id"?: components["schemas"]["SnowflakeType"];
    };
    "LobbyResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "application_id": components["schemas"]["SnowflakeType"];
      "metadata": (Record<string, string> | null);
      "members": Array<components["schemas"]["LobbyMemberResponse"]>;
      "linked_channel"?: components["schemas"]["GuildChannelResponse"];
      "flags": components["schemas"]["UInt32Type"];
      "override_event_webhooks_url"?: (string | null);
    };
    "MLSpamRuleResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "guild_id": components["schemas"]["SnowflakeType"];
      "creator_id": components["schemas"]["SnowflakeType"];
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions": Array<(
        components["schemas"]["BlockMessageActionResponse"]
        | components["schemas"]["FlagToChannelActionResponse"]
        | components["schemas"]["QuarantineUserActionResponse"]
        | components["schemas"]["UserCommunicationDisabledActionResponse"]
      )>;
      "trigger_type": 3;
      "enabled": boolean;
      "exempt_roles": Array<components["schemas"]["SnowflakeType"]>;
      "exempt_channels": Array<components["schemas"]["SnowflakeType"]>;
      "trigger_metadata": components["schemas"]["MLSpamTriggerMetadataResponse"];
    };
    "MLSpamTriggerMetadata": Record<string, unknown>;
    "MLSpamTriggerMetadataResponse": Record<string, unknown>;
    "MLSpamUpsertRequest": {
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem6]
        | [__ArrayItem6, __ArrayItem6]
        | [__ArrayItem6, __ArrayItem6, __ArrayItem6]
        | [__ArrayItem6, __ArrayItem6, __ArrayItem6, __ArrayItem6]
        | [__ArrayItem6, __ArrayItem6, __ArrayItem6, __ArrayItem6, __ArrayItem6]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type": 3;
      "trigger_metadata"?: (null | components["schemas"]["MLSpamTriggerMetadata"]);
    };
    "MLSpamUpsertRequestPartial": {
      "name"?: string;
      "event_type"?: components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem7]
        | [__ArrayItem7, __ArrayItem7]
        | [__ArrayItem7, __ArrayItem7, __ArrayItem7]
        | [__ArrayItem7, __ArrayItem7, __ArrayItem7, __ArrayItem7]
        | [__ArrayItem7, __ArrayItem7, __ArrayItem7, __ArrayItem7, __ArrayItem7]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type"?: 3;
      "trigger_metadata"?: (null | components["schemas"]["MLSpamTriggerMetadata"]);
    };
    "MediaGalleryComponentForMessageRequest": {
      "type": 12;
      "id"?: (number | null);
      "items": (
        [components["schemas"]["MediaGalleryItemForMessageRequest"]]
        | [components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"]]
        | [components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"]]
        | [components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"]]
        | [components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"]]
        | [components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"]]
        | [components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"]]
        | [components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"]]
        | [components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"]]
        | [components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"], components["schemas"]["MediaGalleryItemForMessageRequest"]]
      );
    };
    "MediaGalleryComponentResponse": {
      "type": 12;
      "id": number;
      "items": Array<components["schemas"]["MediaGalleryItemResponse"]>;
    };
    "MediaGalleryItemForMessageRequest": {
      "description"?: (string | null);
      "spoiler"?: (boolean | null);
      "media": components["schemas"]["UnfurledMediaRequest"];
    };
    "MediaGalleryItemResponse": {
      "media": components["schemas"]["UnfurledMediaResponse"];
      "description": (string | null);
      "spoiler": boolean;
    };
    "MentionSpamRuleResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "guild_id": components["schemas"]["SnowflakeType"];
      "creator_id": components["schemas"]["SnowflakeType"];
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions": Array<(
        components["schemas"]["BlockMessageActionResponse"]
        | components["schemas"]["FlagToChannelActionResponse"]
        | components["schemas"]["QuarantineUserActionResponse"]
        | components["schemas"]["UserCommunicationDisabledActionResponse"]
      )>;
      "trigger_type": 5;
      "enabled": boolean;
      "exempt_roles": Array<components["schemas"]["SnowflakeType"]>;
      "exempt_channels": Array<components["schemas"]["SnowflakeType"]>;
      "trigger_metadata": components["schemas"]["MentionSpamTriggerMetadataResponse"];
    };
    "MentionSpamTriggerMetadata": {
      "mention_total_limit"?: (number | null);
      "mention_raid_protection_enabled"?: (boolean | null);
    };
    "MentionSpamTriggerMetadataResponse": {
      "mention_total_limit": number;
      "mention_raid_protection_enabled": boolean;
    };
    "MentionSpamUpsertRequest": {
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem8]
        | [__ArrayItem8, __ArrayItem8]
        | [__ArrayItem8, __ArrayItem8, __ArrayItem8]
        | [__ArrayItem8, __ArrayItem8, __ArrayItem8, __ArrayItem8]
        | [__ArrayItem8, __ArrayItem8, __ArrayItem8, __ArrayItem8, __ArrayItem8]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type": 5;
      "trigger_metadata"?: (null | components["schemas"]["MentionSpamTriggerMetadata"]);
    };
    "MentionSpamUpsertRequestPartial": {
      "name"?: string;
      "event_type"?: components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem9]
        | [__ArrayItem9, __ArrayItem9]
        | [__ArrayItem9, __ArrayItem9, __ArrayItem9]
        | [__ArrayItem9, __ArrayItem9, __ArrayItem9, __ArrayItem9]
        | [__ArrayItem9, __ArrayItem9, __ArrayItem9, __ArrayItem9, __ArrayItem9]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type"?: 5;
      "trigger_metadata"?: (null | components["schemas"]["MentionSpamTriggerMetadata"]);
    };
    "MentionableSelectComponentForMessageRequest": __Type168;
    "MentionableSelectComponentForModalRequest": __Type168;
    "MentionableSelectComponentResponse": {
      "type": 7;
      "id": number;
      "custom_id": string;
      "placeholder"?: string;
      "min_values": number;
      "max_values": number;
      "disabled"?: boolean;
      "default_values"?: Array<(components["schemas"]["RoleSelectDefaultValueResponse"] | components["schemas"]["UserSelectDefaultValueResponse"])>;
    };
    "MessageActivityResponse": {
      "type": components["schemas"]["ActivityActionTypes"];
      "party_id"?: string;
    };
    "MessageAllowedMentionsRequest": {
      "parse"?: (Array<(null | components["schemas"]["AllowedMentionTypes"])> | null);
      "users"?: (Array<(null | components["schemas"]["SnowflakeType"])> | null);
      "roles"?: (Array<(null | components["schemas"]["SnowflakeType"])> | null);
      "replied_user"?: (boolean | null);
    };
    "MessageAttachmentRequest": {
      "id": components["schemas"]["SnowflakeType"];
      "filename"?: (string | null);
      "description"?: (string | null);
      "duration_secs"?: (number | null);
      "waveform"?: (string | null);
      "title"?: (string | null);
      "is_spoiler"?: (boolean | null);
    };
    "MessageAttachmentResponse": __Type167;
    "MessageCallResponse": {
      "ended_timestamp"?: (string | null);
      "participants": Array<components["schemas"]["SnowflakeType"]>;
    };
    "MessageComponentInteractionMetadataResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": 3;
      "user"?: components["schemas"]["UserResponse"];
      "authorizing_integration_owners": Record<string, components["schemas"]["SnowflakeType"]>;
      "original_response_message_id"?: components["schemas"]["SnowflakeType"];
      "interacted_message_id": components["schemas"]["SnowflakeType"];
    };
    "MessageComponentSeparatorSpacingSize": (1 | 2) & (number);
    "MessageComponentTypes": (
      1
      | 2
      | 3
      | 4
      | 5
      | 6
      | 7
      | 8
      | 9
      | 10
      | 11
      | 12
      | 13
      | 14
      | 17
      | 18
      | 19
      | 21
      | 22
      | 23
    ) & (number);
    "MessageCreateRequest": __Type160;
    "MessageEditRequestPartial": {
      "content"?: (string | null);
      "embeds"?: ((
        []
        | [components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
        | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
      ) | null);
      "flags"?: (number | null);
      "allowed_mentions"?: (null | components["schemas"]["MessageAllowedMentionsRequest"]);
      "sticker_ids"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "components"?: (Array<(
        components["schemas"]["ActionRowComponentForMessageRequest"]
        | components["schemas"]["ContainerComponentForMessageRequest"]
        | components["schemas"]["FileComponentForMessageRequest"]
        | components["schemas"]["MediaGalleryComponentForMessageRequest"]
        | components["schemas"]["SectionComponentForMessageRequest"]
        | components["schemas"]["SeparatorComponentForMessageRequest"]
        | components["schemas"]["TextDisplayComponentForMessageRequest"]
      )> | null);
      "attachments"?: ((
        []
        | [components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
        | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
      ) | null);
    };
    "MessageEmbedAudioResponse": {
      "url"?: string;
      "proxy_url"?: string;
      "content_type"?: string;
      "description"?: string;
    };
    "MessageEmbedAuthorResponse": {
      "name": string;
      "url"?: string;
      "icon_url"?: string;
      "proxy_icon_url"?: string;
    };
    "MessageEmbedFieldResponse": {
      "name": string;
      "value": string;
      "inline": boolean;
    };
    "MessageEmbedFooterResponse": {
      "text": string;
      "icon_url"?: string;
      "proxy_icon_url"?: string;
    };
    "MessageEmbedImageResponse": __Type166;
    "MessageEmbedProviderResponse": {
      "name": string;
      "url"?: string;
    };
    "MessageEmbedResponse": {
      "type": string;
      "url"?: string;
      "title"?: string;
      "description"?: string;
      "color"?: number;
      "timestamp"?: string;
      "fields"?: Array<components["schemas"]["MessageEmbedFieldResponse"]>;
      "author"?: components["schemas"]["MessageEmbedAuthorResponse"];
      "provider"?: components["schemas"]["MessageEmbedProviderResponse"];
      "image"?: components["schemas"]["MessageEmbedImageResponse"];
      "thumbnail"?: components["schemas"]["MessageEmbedImageResponse"];
      "video"?: components["schemas"]["MessageEmbedVideoResponse"];
      "audio"?: components["schemas"]["MessageEmbedAudioResponse"];
      "footer"?: components["schemas"]["MessageEmbedFooterResponse"];
      "flags"?: (number | null);
      "components"?: Array<components["schemas"]["ContainerComponentResponse"]>;
    };
    "MessageEmbedVideoResponse": __Type166;
    "MessageInteractionResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": components["schemas"]["InteractionTypes"];
      "name": string;
      "user"?: components["schemas"]["UserResponse"];
      "name_localized"?: string;
    };
    "MessageLobbyMemberResponse": {
      "additional_name": string;
    };
    "MessageMentionChannelResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "type": components["schemas"]["ChannelTypes"];
      "guild_id": components["schemas"]["SnowflakeType"];
    };
    "MessageReactionCountDetailsResponse": {
      "burst": number;
      "normal": number;
    };
    "MessageReactionEmojiResponse": {
      "id": (null | components["schemas"]["SnowflakeType"]);
      "name": (string | null);
      "animated"?: boolean;
    };
    "MessageReactionResponse": {
      "emoji": components["schemas"]["MessageReactionEmojiResponse"];
      "count": number;
      "count_details": components["schemas"]["MessageReactionCountDetailsResponse"];
      "burst_colors": Array<string>;
      "me_burst": boolean;
      "me": boolean;
    };
    "MessageReferenceRequest": {
      "guild_id"?: (null | components["schemas"]["SnowflakeType"]);
      "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      "message_id": components["schemas"]["SnowflakeType"];
      "fail_if_not_exists"?: (boolean | null);
      "type"?: (null | components["schemas"]["MessageReferenceType"]);
    };
    "MessageReferenceResponse": {
      "type": components["schemas"]["MessageReferenceType"];
      "channel_id": components["schemas"]["SnowflakeType"];
      "message_id"?: components["schemas"]["SnowflakeType"];
      "guild_id"?: components["schemas"]["SnowflakeType"];
    };
    "MessageReferenceType": (0) & (number);
    "MessageResponse": {
      "type": components["schemas"]["MessageType"];
      "content": string;
      "mentions": Array<components["schemas"]["UserResponse"]>;
      "mention_roles": Array<components["schemas"]["SnowflakeType"]>;
      "attachments": Array<components["schemas"]["MessageAttachmentResponse"]>;
      "embeds": Array<components["schemas"]["MessageEmbedResponse"]>;
      "timestamp": string;
      "edited_timestamp": (string | null);
      "flags": number;
      "components": Array<(
        components["schemas"]["ActionRowComponentResponse"]
        | components["schemas"]["ContainerComponentResponse"]
        | components["schemas"]["FileComponentResponse"]
        | components["schemas"]["MediaGalleryComponentResponse"]
        | components["schemas"]["SectionComponentResponse"]
        | components["schemas"]["SeparatorComponentResponse"]
        | components["schemas"]["TextDisplayComponentResponse"]
      )>;
      "stickers"?: Array<(components["schemas"]["GuildStickerResponse"] | components["schemas"]["StandardStickerResponse"])>;
      "sticker_items"?: Array<components["schemas"]["MessageStickerItemResponse"]>;
      "id": components["schemas"]["SnowflakeType"];
      "channel_id": components["schemas"]["SnowflakeType"];
      "author": components["schemas"]["UserResponse"];
      "pinned": boolean;
      "mention_everyone": boolean;
      "tts": boolean;
      "call"?: components["schemas"]["MessageCallResponse"];
      "activity"?: components["schemas"]["MessageActivityResponse"];
      "application"?: components["schemas"]["BasicApplicationResponseWithBot"];
      "application_id"?: components["schemas"]["SnowflakeType"];
      "interaction"?: components["schemas"]["MessageInteractionResponse"];
      "nonce"?: (number | string);
      "webhook_id"?: components["schemas"]["SnowflakeType"];
      "message_reference"?: components["schemas"]["MessageReferenceResponse"];
      "thread"?: components["schemas"]["ThreadResponse"];
      "mention_channels"?: Array<components["schemas"]["MessageMentionChannelResponse"]>;
      "role_subscription_data"?: components["schemas"]["MessageRoleSubscriptionDataResponse"];
      "purchase_notification"?: components["schemas"]["PurchaseNotificationResponse"];
      "position"?: number;
      "resolved"?: components["schemas"]["ResolvedObjectsResponse"];
      "poll"?: components["schemas"]["PollResponse"];
      "shared_client_theme"?: components["schemas"]["CustomClientThemeResponse"];
      "interaction_metadata"?: (components["schemas"]["ApplicationCommandInteractionMetadataResponse"] | components["schemas"]["MessageComponentInteractionMetadataResponse"] | components["schemas"]["ModalSubmitInteractionMetadataResponse"]);
      "message_snapshots"?: Array<components["schemas"]["MessageSnapshotResponse"]>;
      "lobby_member"?: components["schemas"]["MessageLobbyMemberResponse"];
      "actor"?: components["schemas"]["UserResponse"];
      "reactions"?: Array<components["schemas"]["MessageReactionResponse"]>;
      "referenced_message"?: (null | components["schemas"]["BasicMessageResponse"]);
    };
    "MessageRoleSubscriptionDataResponse": {
      "role_subscription_listing_id": components["schemas"]["SnowflakeType"];
      "tier_name": string;
      "total_months_subscribed": number;
      "is_renewal": boolean;
    };
    "MessageShareCustomUserThemeBaseTheme": (
      0
      | 1
      | 2
      | 3
      | 4
    ) & (number);
    "MessageSnapshotResponse": {
      "message": components["schemas"]["MinimalContentMessageResponse"];
    };
    "MessageStickerItemResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "format_type": components["schemas"]["StickerFormatTypes"];
    };
    "MessageType": (
      0
      | 1
      | 2
      | 3
      | 4
      | 5
      | 6
      | 7
      | 8
      | 9
      | 10
      | 11
      | 12
      | 14
      | 15
      | 16
      | 17
      | 18
      | 19
      | 20
      | 21
      | 22
      | 23
      | 24
      | 25
      | 26
      | 27
      | 28
      | 29
      | 31
      | 32
      | 36
      | 37
      | 38
      | 39
      | 46
      | 55
    ) & (number);
    "MetadataItemTypes": (
      1
      | 2
      | 3
      | 4
      | 5
      | 6
      | 7
      | 8
    ) & (number);
    "MinimalContentMessageResponse": {
      "type": components["schemas"]["MessageType"];
      "content": string;
      "mentions": Array<components["schemas"]["UserResponse"]>;
      "mention_roles": Array<components["schemas"]["SnowflakeType"]>;
      "attachments": Array<components["schemas"]["MessageAttachmentResponse"]>;
      "embeds": Array<components["schemas"]["MessageEmbedResponse"]>;
      "timestamp": string;
      "edited_timestamp": (string | null);
      "flags": number;
      "components": Array<(
        components["schemas"]["ActionRowComponentResponse"]
        | components["schemas"]["ContainerComponentResponse"]
        | components["schemas"]["FileComponentResponse"]
        | components["schemas"]["MediaGalleryComponentResponse"]
        | components["schemas"]["SectionComponentResponse"]
        | components["schemas"]["SeparatorComponentResponse"]
        | components["schemas"]["TextDisplayComponentResponse"]
      )>;
      "stickers"?: Array<(components["schemas"]["GuildStickerResponse"] | components["schemas"]["StandardStickerResponse"])>;
      "sticker_items"?: Array<components["schemas"]["MessageStickerItemResponse"]>;
    };
    "ModalInteractionCallbackRequest": {
      "type": 9;
      "data": components["schemas"]["ModalInteractionCallbackRequestData"];
    };
    "ModalInteractionCallbackRequestData": {
      "custom_id": string;
      "title": string;
      "components": [__ArrayItem10, ...__ArrayItem10[]];
    };
    "ModalSubmitInteractionMetadataResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": 5;
      "user"?: components["schemas"]["UserResponse"];
      "authorizing_integration_owners": Record<string, components["schemas"]["SnowflakeType"]>;
      "original_response_message_id"?: components["schemas"]["SnowflakeType"];
      "triggering_interaction_metadata": (components["schemas"]["ApplicationCommandInteractionMetadataResponse"] | components["schemas"]["MessageComponentInteractionMetadataResponse"]);
    };
    "MultipleChoiceFormFieldResponse": {
      /**
       * Type of form field
       */
      "field_type": "MULTIPLE_CHOICE";
      /**
       * Label shown above field
       */
      "label"?: string;
      /**
       * Optional helper text shown below label
       */
      "description"?: string;
      /**
       * Whether applicant must fill in field
       */
      "required"?: boolean;
      /**
       * Choices applicant can select from
       */
      "choices": Array<string>;
      /**
       * Index of choice selected by applicant
       */
      "response"?: number;
    };
    "MyGuildResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "icon": (string | null);
      "banner": (string | null);
      "owner": boolean;
      "permissions": string;
      "features": Array<components["schemas"]["GuildFeatures"]>;
      "approximate_member_count"?: (number | null);
      "approximate_presence_count"?: (number | null);
    };
    "NameplatePalette": (
      "crimson"
      | "berry"
      | "sky"
      | "teal"
      | "forest"
      | "bubble_gum"
      | "violet"
      | "cobalt"
      | "clover"
      | "lemon"
      | "white"
      | "black"
    ) & (string);
    "NewMemberActionResponse": {
      "channel_id": components["schemas"]["SnowflakeType"];
      "action_type": components["schemas"]["NewMemberActionType"];
      "title": string;
      "description": string;
      "emoji"?: components["schemas"]["SettingsEmojiResponse"];
      "icon"?: string;
    };
    "NewMemberActionType": (0 | 1) & (number);
    "OAuth2GetAuthorizationResponse": {
      "application": components["schemas"]["ApplicationResponse"];
      "expires": string;
      "scopes": Array<components["schemas"]["OAuth2Scopes"]>;
      "user"?: components["schemas"]["UserResponse"];
    };
    "OAuth2GetKeys": {
      "keys": Array<components["schemas"]["OAuth2Key"]>;
    };
    "OAuth2GetOpenIDConnectUserInfoResponse": {
      "sub": string;
      "email"?: (string | null);
      "email_verified"?: boolean;
      "preferred_username"?: string;
      "nickname"?: (string | null);
      "picture"?: string;
      "locale"?: string;
    };
    "OAuth2Key": {
      "kty": string;
      "use": string;
      "kid": string;
      "n": string;
      "e": string;
      "alg": string;
    };
    "OAuth2Scopes": (
      "identify"
      | "email"
      | "connections"
      | "guilds"
      | "guilds.join"
      | "guilds.members.read"
      | "gdm.join"
      | "bot"
      | "rpc"
      | "rpc.notifications.read"
      | "rpc.voice.read"
      | "rpc.voice.write"
      | "rpc.video.read"
      | "rpc.video.write"
      | "rpc.screenshare.read"
      | "rpc.screenshare.write"
      | "rpc.activities.write"
      | "webhook.incoming"
      | "messages.read"
      | "applications.builds.upload"
      | "applications.builds.read"
      | "applications.commands"
      | "applications.commands.permissions.update"
      | "applications.commands.update"
      | "applications.store.update"
      | "applications.entitlements"
      | "activities.read"
      | "activities.write"
      | "activities.invites.write"
      | "relationships.read"
      | "voice"
      | "dm_channels.read"
      | "role_connections.write"
      | "openid"
    ) & (string);
    "OnboardingPromptOptionRequest": {
      "id"?: (null | components["schemas"]["SnowflakeType"]);
      "title": string;
      "description"?: (string | null);
      "emoji_id"?: (null | components["schemas"]["SnowflakeType"]);
      "emoji_name"?: (string | null);
      "emoji_animated"?: (boolean | null);
      "role_ids"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "channel_ids"?: (Array<components["schemas"]["SnowflakeType"]> | null);
    };
    "OnboardingPromptOptionResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "title": string;
      "description": string;
      "emoji": components["schemas"]["SettingsEmojiResponse"];
      "role_ids": Array<components["schemas"]["SnowflakeType"]>;
      "channel_ids": Array<components["schemas"]["SnowflakeType"]>;
    };
    "OnboardingPromptResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "title": string;
      "options": Array<components["schemas"]["OnboardingPromptOptionResponse"]>;
      "single_select": boolean;
      "required": boolean;
      "in_onboarding": boolean;
      "type": components["schemas"]["OnboardingPromptType"];
    };
    "OnboardingPromptType": (0 | 1) & (number);
    "ParagraphFormFieldResponse": {
      /**
       * Type of form field
       */
      "field_type": "PARAGRAPH";
      /**
       * Label shown above field
       */
      "label"?: string;
      /**
       * Optional helper text shown below label
       */
      "description"?: string;
      /**
       * Whether applicant must fill in field
       */
      "required"?: boolean;
      /**
       * Placeholder text shown in empty input
       */
      "placeholder"?: string;
      /**
       * Applicant's text response
       */
      "response"?: string;
    };
    "PartialDiscordIntegrationResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": "discord";
      "name": (string | null);
      "account": components["schemas"]["AccountResponse"];
      "application_id": components["schemas"]["SnowflakeType"];
    };
    "PartialExternalConnectionIntegrationResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": "twitch" | "youtube";
      "name": (string | null);
      "account": components["schemas"]["AccountResponse"];
    };
    "PartialGuildSubscriptionIntegrationResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": "guild_subscription";
      "name": (string | null);
      "account": components["schemas"]["AccountResponse"];
    };
    "PermissionsResponse": {
      /**
       * The computed permissions, as a stringified bitfield
       */
      "permissions": string;
    };
    "PinnedMessageResponse": {
      "pinned_at": string;
      "message": components["schemas"]["MessageResponse"];
    };
    "PinnedMessagesResponse": {
      "items": Array<components["schemas"]["PinnedMessageResponse"]>;
      "has_more": boolean;
    };
    "PollAnswerCreateRequest": {
      /**
       * The data of the answer
       */
      "poll_media": components["schemas"]["PollMediaCreateRequest"];
    };
    "PollAnswerDetailsResponse": {
      "users": Array<components["schemas"]["UserResponse"]>;
    };
    "PollAnswerResponse": {
      /**
       * The ID of the answer
       */
      "answer_id": number;
      /**
       * The data of the answer
       */
      "poll_media": components["schemas"]["PollMediaResponse"];
    };
    "PollCreateRequest": {
      /**
       * The question of the poll. Only `text` is supported.
       */
      "question": components["schemas"]["PollMedia"];
      /**
       * Each of the answers available in the poll, up to 10
       */
      "answers": (
        [components["schemas"]["PollAnswerCreateRequest"]]
        | [components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"]]
        | [components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"]]
        | [components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"]]
        | [components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"]]
        | [components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"]]
        | [components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"]]
        | [components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"]]
        | [components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"]]
        | [components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"], components["schemas"]["PollAnswerCreateRequest"]]
      );
      /**
       * Whether a user can select multiple answers
       */
      "allow_multiselect"?: (boolean | null);
      /**
       * The layout type of the poll. Defaults to... DEFAULT!
       */
      "layout_type"?: (null | components["schemas"]["PollLayoutTypes"]);
      /**
       * Number of hours the poll should be open for, up to 32 days. Defaults to 24
       */
      "duration"?: (number | null);
    };
    "PollEmoji": __Type165;
    "PollEmojiCreateRequest": __Type165;
    "PollLayoutTypes": (1) & (number);
    "PollMedia": {
      /**
       * The text of the field
       */
      "text"?: (string | null);
      /**
       * The emoji of the field
       */
      "emoji"?: (null | components["schemas"]["PollEmoji"]);
    };
    "PollMediaCreateRequest": {
      /**
       * The text of the field
       */
      "text"?: (string | null);
      /**
       * The emoji of the field
       */
      "emoji"?: (null | components["schemas"]["PollEmojiCreateRequest"]);
    };
    "PollMediaResponse": {
      /**
       * The text of the field
       */
      "text"?: string;
      /**
       * The emoji of the field
       */
      "emoji"?: components["schemas"]["MessageReactionEmojiResponse"];
    };
    "PollResponse": {
      /**
       * The question of the poll. Only `text` is supported.
       */
      "question": components["schemas"]["PollMediaResponse"];
      /**
       * Each of the answers available in the poll
       */
      "answers": Array<components["schemas"]["PollAnswerResponse"]>;
      /**
       * The time when the poll ends
       */
      "expiry": string;
      /**
       * Whether a user can select multiple answers
       */
      "allow_multiselect": boolean;
      /**
       * The layout type of the poll
       */
      "layout_type": components["schemas"]["PollLayoutTypes"];
      /**
       * The results of the poll
       */
      "results": components["schemas"]["PollResultsResponse"];
    };
    "PollResultsEntryResponse": {
      /**
       * The answer_id
       */
      "id": number;
      /**
       * The number of votes for this answer
       */
      "count": number;
      /**
       * Whether the current user voted for this answer
       */
      "me_voted": boolean;
    };
    "PollResultsResponse": {
      /**
       * The counts for each answer
       */
      "answer_counts": Array<components["schemas"]["PollResultsEntryResponse"]>;
      /**
       * Whether the votes have been precisely counted
       */
      "is_finalized": boolean;
    };
    "PongInteractionCallbackRequest": {
      "type": 1;
    };
    "PremiumGuildTiers": (
      0
      | 1
      | 2
      | 3
    ) & (number);
    "PremiumTypes": (
      0
      | 1
      | 2
      | 3
    ) & (number);
    "PrivateApplicationResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "icon": (string | null);
      "description": string;
      "type": (null | components["schemas"]["ApplicationTypes"]);
      "cover_image"?: string;
      "primary_sku_id"?: components["schemas"]["SnowflakeType"];
      "flags": number;
      "flags_new": string;
      "bot"?: components["schemas"]["UserResponse"];
      "slug"?: string;
      "conjure_project_id"?: components["schemas"]["SnowflakeType"];
      "vibegrations_project_id"?: components["schemas"]["SnowflakeType"];
      "guild_id"?: components["schemas"]["SnowflakeType"];
      "rpc_origins"?: Array<string>;
      "bot_public"?: boolean;
      "bot_require_code_grant"?: boolean;
      "terms_of_service_url"?: string;
      "privacy_policy_url"?: string;
      "custom_install_url"?: string;
      "install_params"?: components["schemas"]["ApplicationOAuth2InstallParamsResponse"];
      "integration_types_config"?: Record<string, components["schemas"]["ApplicationIntegrationTypeConfigurationResponse"]>;
      "verify_key": string;
      "max_participants"?: (number | null);
      "tags"?: Array<string>;
      "redirect_uris": Array<string>;
      "interactions_endpoint_url": (string | null);
      "role_connections_verification_url": (string | null);
      "owner": components["schemas"]["UserResponse"];
      "approximate_guild_count": number;
      "approximate_user_install_count": number;
      "approximate_user_authorization_count": number;
      "event_webhooks_url"?: (string | null);
      "event_webhooks_status"?: components["schemas"]["ApplicationEventWebhooksStatus"];
      "event_webhooks_types"?: Array<(
        "APPLICATION_AUTHORIZED"
        | "APPLICATION_DEAUTHORIZED"
        | "ENTITLEMENT_CREATE"
        | "ENTITLEMENT_DELETE"
        | "ENTITLEMENT_UPDATE"
        | "GAME_DIRECT_MESSAGE_CREATE"
        | "GAME_DIRECT_MESSAGE_DELETE"
        | "GAME_DIRECT_MESSAGE_UPDATE"
        | "LOBBY_MESSAGE_CREATE"
        | "LOBBY_MESSAGE_DELETE"
        | "LOBBY_MESSAGE_UPDATE"
        | "QUEST_USER_ENROLLMENT"
      )>;
      "explicit_content_filter": components["schemas"]["ApplicationExplicitContentFilterTypes"];
      "team": (null | components["schemas"]["TeamResponse"]);
      "eligible_oauth2_scopes": Array<components["schemas"]["OAuth2Scopes"]>;
    };
    "PrivateChannelLocation": {
      "id": string;
      "kind": "pc";
      "channel_id": components["schemas"]["SnowflakeType"];
    };
    "PrivateChannelResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": 1;
      "last_message_id"?: (null | components["schemas"]["SnowflakeType"]);
      "flags": number;
      "last_pin_timestamp"?: (string | null);
      "recipients": Array<components["schemas"]["UserResponse"]>;
    };
    "PrivateGroupChannelResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "type": 3;
      "last_message_id"?: (null | components["schemas"]["SnowflakeType"]);
      "flags": number;
      "last_pin_timestamp"?: (string | null);
      "recipients": Array<components["schemas"]["UserResponse"]>;
      "name": (string | null);
      "icon": (string | null);
      "owner_id": components["schemas"]["SnowflakeType"];
      "managed"?: boolean;
      "application_id"?: components["schemas"]["SnowflakeType"];
    };
    "PrivateGuildMemberResponse": {
      /**
       * the member's guild avatar hash
       */
      "avatar": (string | null);
      /**
       * data for the member's guild avatar decoration
       */
      "avatar_decoration_data"?: (null | components["schemas"]["UserAvatarDecorationResponse"]);
      /**
       * the member's guild banner hash
       */
      "banner": (string | null);
      /**
       * when the user's timeout will expire and the user will be able to communicate in the guild again, null or a time in the past if the user is not timed out
       */
      "communication_disabled_until": (string | null);
      /**
       * guild member flags represented as a bit set, defaults to 0
       */
      "flags": number;
      /**
       * when the user joined the guild
       */
      "joined_at": string;
      /**
       * this user's guild nickname
       */
      "nick": (string | null);
      /**
       * whether the user has not yet passed the guild's Membership Screening requirements
       */
      "pending": boolean;
      /**
       * when the user started boosting the guild
       */
      "premium_since": (string | null);
      /**
       * array of role object ids
       */
      "roles": Array<components["schemas"]["SnowflakeType"]>;
      /**
       * data for the member's collectibles
       */
      "collectibles"?: (null | components["schemas"]["UserCollectiblesResponse"]);
      /**
       * the user this guild member represents
       */
      "user": components["schemas"]["UserResponse"];
      /**
       * whether the user is muted in voice channels
       */
      "mute": boolean;
      /**
       * whether the user is deafened in voice channels
       */
      "deaf": boolean;
      "permissions"?: string;
    };
    "ProvisionalTokenResponse": {
      "token_type": string;
      "access_token": string;
      "expires_in": number;
      "scope": string;
      "id_token": string;
      "refresh_token"?: (string | null);
      "scopes"?: (Array<string> | null);
      "expires_at_s"?: (number | null);
    };
    "PruneGuildRequest": {
      "days"?: (number | null);
      "compute_prune_count"?: (boolean | null);
      "include_roles"?: (string | Array<components["schemas"]["SnowflakeType"]> | null);
    };
    "PurchaseNotificationResponse": {
      "type": components["schemas"]["PurchaseType"];
      "guild_product_purchase"?: components["schemas"]["GuildProductPurchaseResponse"];
    };
    "PurchaseType": (0) & (number);
    "QuarantineUserAction": {
      "type": 4;
      "metadata"?: (null | components["schemas"]["QuarantineUserActionMetadata"]);
    };
    "QuarantineUserActionMetadata": Record<string, unknown>;
    "QuarantineUserActionMetadataResponse": Record<string, unknown>;
    "QuarantineUserActionResponse": {
      "type": 4;
      "metadata": components["schemas"]["QuarantineUserActionMetadataResponse"];
    };
    "RadioGroupComponentForModalRequest": {
      "type": 21;
      "id"?: (number | null);
      "custom_id": string;
      "required"?: (boolean | null);
      "options": (
        [components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"]]
        | [components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"]]
        | [components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"]]
        | [components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"]]
        | [components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"]]
        | [components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"]]
        | [components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"]]
        | [components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"]]
        | [components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"], components["schemas"]["RadioGroupOptionForRequest"]]
      );
    };
    "RadioGroupOptionForRequest": __Type164;
    "ReactionTypes": (0 | 1) & (number);
    "RecurrenceRule": {
      /**
       * Starting time of the recurrence interval
       */
      "start": string;
      /**
       * Ending time of the recurrence interval
       */
      "end"?: (string | null);
      /**
       * How often the event occurs
       */
      "frequency": components["schemas"]["RecurrenceRuleFrequencies"];
      /**
       * The spacing between events, defined by frequency
       */
      "interval"?: (number | null);
      /**
       * Set of specific days within a week for the event to recur on
       */
      "by_weekday"?: ((
        []
        | [components["schemas"]["RecurrenceRuleWeekdays"]]
        | [components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"]]
        | [components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"]]
        | [components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"]]
        | [components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"]]
        | [components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"]]
        | [components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"], components["schemas"]["RecurrenceRuleWeekdays"]]
      ) | null);
      /**
       * List of specific days within a specific week to recur on
       */
      "by_n_weekday"?: ((
        []
        | [components["schemas"]["ByNWeekday"]]
        | [components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"]]
        | [components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"]]
        | [components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"]]
        | [components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"]]
        | [components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"]]
        | [components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"], components["schemas"]["ByNWeekday"]]
      ) | null);
      /**
       * Set of specific months to recur on
       */
      "by_month"?: (Array<components["schemas"]["RecurrenceRuleMonths"]> | null);
      /**
       * Set of specific dates within a month to recur on
       */
      "by_month_day"?: (Array<number> | null);
      /**
       * Set of days within a year to recur on (1-364)
       */
      "by_year_day"?: (Array<number> | null);
      /**
       * Total number of times the event is allowed to recur
       */
      "count"?: (number | null);
    };
    "RecurrenceRuleFrequencies": (
      3
      | 2
      | 1
      | 0
    ) & (number);
    "RecurrenceRuleMonths": (
      1
      | 2
      | 3
      | 4
      | 5
      | 6
      | 7
      | 8
      | 9
      | 10
      | 11
      | 12
    ) & (number);
    "RecurrenceRuleResponse": {
      /**
       * Starting time of the recurrence interval
       */
      "start": string;
      /**
       * Ending time of the recurrence interval
       */
      "end"?: (string | null);
      /**
       * How often the event occurs
       */
      "frequency": components["schemas"]["RecurrenceRuleFrequencies"];
      /**
       * The spacing between events, defined by frequency
       */
      "interval": number;
      /**
       * Set of specific days within a week for the event to recur on
       */
      "by_weekday": (Array<components["schemas"]["RecurrenceRuleWeekdays"]> | null);
      /**
       * List of specific days within a specific week to recur on
       */
      "by_n_weekday": (Array<components["schemas"]["ByNWeekdayResponse"]> | null);
      /**
       * Set of specific months to recur on
       */
      "by_month": (Array<components["schemas"]["RecurrenceRuleMonths"]> | null);
      /**
       * Set of specific dates within a month to recur on
       */
      "by_month_day": (Array<number> | null);
      /**
       * Set of days within a year to recur on (1-364)
       */
      "by_year_day"?: (Array<number> | null);
      /**
       * Total number of times the event is allowed to recur
       */
      "count"?: (number | null);
    };
    "RecurrenceRuleWeekdays": (
      0
      | 1
      | 2
      | 3
      | 4
      | 5
      | 6
    ) & (number);
    "ResolvedObjectsResponse": {
      "users"?: (Record<string, components["schemas"]["UserResponse"]> | null);
      "members"?: (Record<string, components["schemas"]["BasicGuildMemberResponse"]> | null);
      "channels"?: (Record<string, (
        components["schemas"]["GuildChannelResponse"]
        | components["schemas"]["PrivateChannelResponse"]
        | components["schemas"]["PrivateGroupChannelResponse"]
        | components["schemas"]["ThreadResponse"]
      )> | null);
      "roles"?: (Record<string, components["schemas"]["GuildRoleResponse"]> | null);
    };
    "ResourceChannelResponse": {
      "channel_id": components["schemas"]["SnowflakeType"];
      "title": string;
      "emoji"?: components["schemas"]["SettingsEmojiResponse"];
      "icon"?: string;
      "description": string;
    };
    "RichEmbed": {
      "type"?: (string | null);
      "url"?: (string | null);
      "title"?: (string | null);
      "color"?: (number | null);
      "timestamp"?: (string | null);
      "description"?: (string | null);
      "author"?: (null | components["schemas"]["RichEmbedAuthor"]);
      "image"?: (null | components["schemas"]["RichEmbedImage"]);
      "thumbnail"?: (null | components["schemas"]["RichEmbedThumbnail"]);
      "footer"?: (null | components["schemas"]["RichEmbedFooter"]);
      "fields"?: (Array<components["schemas"]["RichEmbedField"]> | null);
      "provider"?: (null | components["schemas"]["RichEmbedProvider"]);
      "video"?: (null | components["schemas"]["RichEmbedVideo"]);
      "audio"?: (null | components["schemas"]["RichEmbedAudio"]);
    };
    "RichEmbedAudio": {
      "url"?: (string | null);
      "description"?: (string | null);
    };
    "RichEmbedAuthor": {
      "name"?: (string | null);
      "url"?: (string | null);
      "icon_url"?: (string | null);
    };
    "RichEmbedField": {
      "name": string;
      "value": string;
      "inline"?: (boolean | null);
    };
    "RichEmbedFooter": {
      "text"?: (string | null);
      "icon_url"?: (string | null);
    };
    "RichEmbedImage": __Type163;
    "RichEmbedProvider": {
      "name"?: (string | null);
      "url"?: (string | null);
    };
    "RichEmbedThumbnail": __Type163;
    "RichEmbedVideo": __Type163;
    "RoleColors": {
      "primary_color"?: (number | null);
      "secondary_color"?: (number | null);
      "tertiary_color"?: (number | null);
    };
    "RoleSelectComponentForMessageRequest": __Type162;
    "RoleSelectComponentForModalRequest": __Type162;
    "RoleSelectComponentResponse": {
      "type": 6;
      "id": number;
      "custom_id": string;
      "placeholder"?: string;
      "min_values": number;
      "max_values": number;
      "disabled"?: boolean;
      "default_values"?: Array<components["schemas"]["RoleSelectDefaultValueResponse"]>;
    };
    "RoleSelectDefaultValue": __Type161;
    "RoleSelectDefaultValueResponse": __Type161;
    "SDKMessageRequest": __Type160;
    "SKUIneligibilityReason": (0 | 1 | 2) & (number);
    "ScheduledEventResponse": {
      /**
       * ID of the scheduled event
       */
      "id": components["schemas"]["SnowflakeType"];
      /**
       * ID of the guild the scheduled event belongs to
       */
      "guild_id": components["schemas"]["SnowflakeType"];
      /**
       * Name of the scheduled event
       */
      "name": string;
      /**
       * Description of the scheduled event
       */
      "description": (string | null);
      /**
       * Channel ID in which the scheduled event will be hosted, or null if entity type is EXTERNAL
       */
      "channel_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * ID of the user that created the scheduled event
       */
      "creator_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * User that created the scheduled event
       */
      "creator"?: components["schemas"]["UserResponse"];
      /**
       * Cover image hash of the scheduled event
       */
      "image": (string | null);
      /**
       * When the scheduled event will start
       */
      "scheduled_start_time": string;
      /**
       * When the scheduled event will end, or null if no end time
       */
      "scheduled_end_time": (string | null);
      /**
       * Status of the scheduled event
       */
      "status": components["schemas"]["GuildScheduledEventStatuses"];
      /**
       * Type of hosting entity associated with the scheduled event
       */
      "entity_type": components["schemas"]["GuildScheduledEventEntityTypes"];
      /**
       * ID of the hosting entity associated with the scheduled event
       */
      "entity_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event, or null if not recurring
       */
      "recurrence_rule": (null | components["schemas"]["RecurrenceRuleResponse"]);
      /**
       * Number of users subscribed to the scheduled event
       */
      "user_count"?: number;
      /**
       * Privacy level of the scheduled event
       */
      "privacy_level": components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "user_rsvp"?: (null | components["schemas"]["ScheduledEventUserResponse"]);
      "guild_scheduled_event_exceptions": Array<components["schemas"]["GuildScheduledEventExceptionResponse"]>;
    };
    "ScheduledEventUserCountResponse": {
      /**
       * The number of users subscribed to the scheduled event
       */
      "guild_scheduled_event_count": number;
      /**
       * Map of exception IDs to user counts for each exception
       */
      "guild_scheduled_event_exception_counts": Record<string, number>;
    };
    "ScheduledEventUserResponse": {
      /**
       * ID of the scheduled event
       */
      "guild_scheduled_event_id": components["schemas"]["SnowflakeType"];
      /**
       * ID of the scheduled event exception
       */
      "guild_scheduled_event_exception_id"?: (null | components["schemas"]["SnowflakeType"]);
      /**
       * ID of the user
       */
      "user_id": components["schemas"]["SnowflakeType"];
      /**
       * User object for the RSVP user
       */
      "user"?: components["schemas"]["UserResponse"];
      /**
       * Guild member object for the RSVP user
       */
      "member"?: components["schemas"]["GuildMemberResponse"];
      /**
       * User's RSVP status for the event
       */
      "response": components["schemas"]["GuildScheduledEventUserResponses"];
    };
    "SearchIndexNotReadyResponse": {
      "message": string;
      "code": number;
      "documents_indexed": number;
      "retry_after": number;
    };
    "SearchMessageResponse": {
      "type": components["schemas"]["MessageType"];
      "content": string;
      "mentions": Array<components["schemas"]["UserResponse"]>;
      "mention_roles": Array<components["schemas"]["SnowflakeType"]>;
      "attachments": Array<components["schemas"]["MessageAttachmentResponse"]>;
      "embeds": Array<components["schemas"]["MessageEmbedResponse"]>;
      "timestamp": string;
      "edited_timestamp": (string | null);
      "flags": number;
      "components": Array<(
        components["schemas"]["ActionRowComponentResponse"]
        | components["schemas"]["ContainerComponentResponse"]
        | components["schemas"]["FileComponentResponse"]
        | components["schemas"]["MediaGalleryComponentResponse"]
        | components["schemas"]["SectionComponentResponse"]
        | components["schemas"]["SeparatorComponentResponse"]
        | components["schemas"]["TextDisplayComponentResponse"]
      )>;
      "stickers"?: Array<(components["schemas"]["GuildStickerResponse"] | components["schemas"]["StandardStickerResponse"])>;
      "sticker_items"?: Array<components["schemas"]["MessageStickerItemResponse"]>;
      "id": components["schemas"]["SnowflakeType"];
      "channel_id": components["schemas"]["SnowflakeType"];
      "author": components["schemas"]["UserResponse"];
      "pinned": boolean;
      "mention_everyone": boolean;
      "tts": boolean;
      "call"?: components["schemas"]["MessageCallResponse"];
      "activity"?: components["schemas"]["MessageActivityResponse"];
      "application"?: components["schemas"]["BasicApplicationResponseWithBot"];
      "application_id"?: components["schemas"]["SnowflakeType"];
      "interaction"?: components["schemas"]["MessageInteractionResponse"];
      "nonce"?: (number | string);
      "webhook_id"?: components["schemas"]["SnowflakeType"];
      "message_reference"?: components["schemas"]["MessageReferenceResponse"];
      "thread"?: components["schemas"]["ThreadResponse"];
      "mention_channels"?: Array<components["schemas"]["MessageMentionChannelResponse"]>;
      "role_subscription_data"?: components["schemas"]["MessageRoleSubscriptionDataResponse"];
      "purchase_notification"?: components["schemas"]["PurchaseNotificationResponse"];
      "position"?: number;
      "resolved"?: components["schemas"]["ResolvedObjectsResponse"];
      "poll"?: components["schemas"]["PollResponse"];
      "shared_client_theme"?: components["schemas"]["CustomClientThemeResponse"];
      "interaction_metadata"?: (components["schemas"]["ApplicationCommandInteractionMetadataResponse"] | components["schemas"]["MessageComponentInteractionMetadataResponse"] | components["schemas"]["ModalSubmitInteractionMetadataResponse"]);
      "message_snapshots"?: Array<components["schemas"]["MessageSnapshotResponse"]>;
      "lobby_member"?: components["schemas"]["MessageLobbyMemberResponse"];
      "actor"?: components["schemas"]["UserResponse"];
      "reactions"?: Array<components["schemas"]["MessageReactionResponse"]>;
      "referenced_message"?: (null | components["schemas"]["BasicMessageResponse"]);
      "hit": boolean;
      "restriction_count"?: number;
      "author_restriction_count"?: number;
      "source_author_restriction_count"?: number;
      "forward_source_author_id"?: components["schemas"]["SnowflakeType"];
    };
    "SearchableEmbedType": (
      "image"
      | "video"
      | "gif"
      | "sound"
      | "article"
    ) & (string);
    "SectionComponentForMessageRequest": {
      "type": 9;
      "id"?: (number | null);
      "components": ([components["schemas"]["TextDisplayComponentForMessageRequest"]] | [components["schemas"]["TextDisplayComponentForMessageRequest"], components["schemas"]["TextDisplayComponentForMessageRequest"]] | [components["schemas"]["TextDisplayComponentForMessageRequest"], components["schemas"]["TextDisplayComponentForMessageRequest"], components["schemas"]["TextDisplayComponentForMessageRequest"]]);
      "accessory": (components["schemas"]["ButtonComponentForMessageRequest"] | components["schemas"]["ThumbnailComponentForMessageRequest"]);
    };
    "SectionComponentResponse": {
      "type": 9;
      "id": number;
      "components": Array<components["schemas"]["TextDisplayComponentResponse"]>;
      "accessory": (components["schemas"]["ButtonComponentResponse"] | components["schemas"]["ThumbnailComponentResponse"]);
    };
    "SeparatorComponentForMessageRequest": {
      "type": 14;
      "id"?: (number | null);
      "spacing"?: (null | components["schemas"]["MessageComponentSeparatorSpacingSize"]);
      "divider"?: (boolean | null);
    };
    "SeparatorComponentResponse": {
      "type": 14;
      "id": number;
      "spacing": components["schemas"]["MessageComponentSeparatorSpacingSize"];
      "divider": boolean;
    };
    "SettingsEmojiResponse": {
      "id": (null | components["schemas"]["SnowflakeType"]);
      "name": (string | null);
      "animated": boolean;
    };
    "SlackWebhook": {
      "text"?: (string | null);
      "username"?: (string | null);
      "icon_url"?: (string | null);
      "attachments"?: (Array<components["schemas"]["WebhookSlackEmbed"]> | null);
    };
    "SnowflakeSelectDefaultValueTypes": ("user" | "role" | "channel") & (string);
    "SnowflakeType": string;
    "SocialLayerSKUPurchaseEligibilityCallbackData": {
      "eligible": boolean;
      "ineligible_reason"?: (null | components["schemas"]["SKUIneligibilityReason"]);
      "ineligible_reason_description"?: (string | null);
    };
    "SocialLayerSKUPurchaseEligibilityInteractionCallbackRequest": {
      "type": 13;
      "data": components["schemas"]["SocialLayerSKUPurchaseEligibilityCallbackData"];
    };
    "SortingMode": ("relevance" | "timestamp") & (string);
    "SortingOrder": ("asc" | "desc") & (string);
    "SoundboardCreateRequest": {
      "name": string;
      "volume"?: (number | null);
      "emoji_id"?: (null | components["schemas"]["SnowflakeType"]);
      "emoji_name"?: (string | null);
      "sound": string;
    };
    "SoundboardPatchRequestPartial": {
      "name"?: string;
      "volume"?: (number | null);
      "emoji_id"?: (null | components["schemas"]["SnowflakeType"]);
      "emoji_name"?: (string | null);
    };
    "SoundboardSoundResponse": {
      "name": string;
      "sound_id": components["schemas"]["SnowflakeType"];
      "volume": number;
      "emoji_id": (null | components["schemas"]["SnowflakeType"]);
      "emoji_name": (string | null);
      "guild_id"?: components["schemas"]["SnowflakeType"];
      "available": boolean;
      "user"?: components["schemas"]["UserResponse"];
    };
    "SoundboardSoundSendRequest": {
      "sound_id": components["schemas"]["SnowflakeType"];
      "source_guild_id"?: (null | components["schemas"]["SnowflakeType"]);
    };
    "StageInstanceResponse": {
      "guild_id": components["schemas"]["SnowflakeType"];
      "channel_id": components["schemas"]["SnowflakeType"];
      "topic": string;
      "privacy_level": components["schemas"]["StageInstancesPrivacyLevels"];
      "id": components["schemas"]["SnowflakeType"];
      "discoverable_disabled": boolean;
      "guild_scheduled_event_id": (null | components["schemas"]["SnowflakeType"]);
    };
    "StageInstancesPrivacyLevels": (1 | 2) & (number);
    "StageScheduledEventCreateRequest": {
      "name": string;
      "description"?: (string | null);
      "image"?: (string | null);
      "scheduled_start_time": string;
      "scheduled_end_time"?: (string | null);
      "privacy_level": components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "entity_type": 1;
      "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event
       */
      "recurrence_rule"?: (null | components["schemas"]["RecurrenceRule"]);
      "entity_metadata"?: (null | components["schemas"]["EntityMetadataStageInstance"]);
    };
    "StageScheduledEventPatchRequestPartial": {
      "status"?: (null | components["schemas"]["GuildScheduledEventStatuses"]);
      "name"?: string;
      "description"?: (string | null);
      "image"?: (string | null);
      "scheduled_start_time"?: string;
      "scheduled_end_time"?: (string | null);
      "entity_type"?: (null | 1);
      "privacy_level"?: components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event
       */
      "recurrence_rule"?: (null | components["schemas"]["RecurrenceRule"]);
      "entity_metadata"?: (null | components["schemas"]["EntityMetadataStageInstance"]);
    };
    "StageScheduledEventResponse": {
      /**
       * ID of the scheduled event
       */
      "id": components["schemas"]["SnowflakeType"];
      /**
       * ID of the guild the scheduled event belongs to
       */
      "guild_id": components["schemas"]["SnowflakeType"];
      /**
       * Name of the scheduled event
       */
      "name": string;
      /**
       * Description of the scheduled event
       */
      "description": (string | null);
      /**
       * Channel ID in which the scheduled event will be hosted, or null if entity type is EXTERNAL
       */
      "channel_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * ID of the user that created the scheduled event
       */
      "creator_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * User that created the scheduled event
       */
      "creator"?: components["schemas"]["UserResponse"];
      /**
       * Cover image hash of the scheduled event
       */
      "image": (string | null);
      /**
       * When the scheduled event will start
       */
      "scheduled_start_time": string;
      /**
       * When the scheduled event will end, or null if no end time
       */
      "scheduled_end_time": (string | null);
      /**
       * Status of the scheduled event
       */
      "status": components["schemas"]["GuildScheduledEventStatuses"];
      /**
       * Type of hosting entity associated with the scheduled event
       */
      "entity_type": 1;
      /**
       * ID of the hosting entity associated with the scheduled event
       */
      "entity_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event, or null if not recurring
       */
      "recurrence_rule": (null | components["schemas"]["RecurrenceRuleResponse"]);
      /**
       * Number of users subscribed to the scheduled event
       */
      "user_count"?: number;
      /**
       * Privacy level of the scheduled event
       */
      "privacy_level": components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "user_rsvp"?: (null | components["schemas"]["ScheduledEventUserResponse"]);
      "guild_scheduled_event_exceptions": Array<components["schemas"]["GuildScheduledEventExceptionResponse"]>;
      "entity_metadata": (null | components["schemas"]["EntityMetadataStageInstanceResponse"]);
    };
    "StandardStickerResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "tags": string;
      "type": 1;
      "format_type": (null | components["schemas"]["StickerFormatTypes"]);
      "description": (string | null);
      "pack_id": components["schemas"]["SnowflakeType"];
      "sort_value": number;
    };
    "StickerFormatTypes": (
      1
      | 2
      | 3
      | 4
    ) & (number);
    "StickerPackCollectionResponse": {
      "sticker_packs": Array<components["schemas"]["StickerPackResponse"]>;
    };
    "StickerPackResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "sku_id": components["schemas"]["SnowflakeType"];
      "name": string;
      "description": (string | null);
      "stickers": Array<components["schemas"]["StandardStickerResponse"]>;
      "cover_sticker_id"?: components["schemas"]["SnowflakeType"];
      "banner_asset_id"?: components["schemas"]["SnowflakeType"];
    };
    "StickerTypes": (1 | 2) & (number);
    "StringSelectComponentForMessageRequest": __Type159;
    "StringSelectComponentForModalRequest": __Type159;
    "StringSelectComponentResponse": {
      "type": 3;
      "id": number;
      "custom_id": string;
      "placeholder"?: string;
      "min_values": number;
      "max_values": number;
      "disabled"?: boolean;
      "options": Array<components["schemas"]["StringSelectOptionResponse"]>;
    };
    "StringSelectOptionForRequest": {
      "label": string;
      "value": string;
      "description"?: (string | null);
      "default"?: (boolean | null);
      "emoji"?: (null | components["schemas"]["ComponentEmojiForRequest"]);
    };
    "StringSelectOptionResponse": {
      "label": string;
      "value": string;
      "description"?: string;
      "emoji"?: components["schemas"]["ComponentEmojiResponse"];
      "default"?: boolean;
    };
    "SubscriptionResponse": {
      /**
       * ID of the subscription
       */
      "id": components["schemas"]["SnowflakeType"];
      /**
       * ID of the user who is subscribed
       */
      "user_id": components["schemas"]["SnowflakeType"];
      /**
       * List of SKUs subscribed to
       */
      "sku_ids": Array<components["schemas"]["SnowflakeType"]>;
      /**
       * List of SKUs that this user will be subscribed to at renewal
       */
      "renewal_sku_ids": (Array<components["schemas"]["SnowflakeType"]> | null);
      /**
       * List of entitlements granted for this subscription
       */
      "entitlement_ids": Array<components["schemas"]["SnowflakeType"]>;
      /**
       * Start of the current subscription period
       */
      "current_period_start": string;
      /**
       * End of the current subscription period
       */
      "current_period_end": string;
      /**
       * Current status of the subscription
       */
      "status": components["schemas"]["SubscriptionResponseStatusType"];
      /**
       * When the subscription was canceled
       */
      "canceled_at": (string | null);
      /**
       * ISO3166-1 alpha-2 country code of the payment source used to purchase the subscription
       */
      "country"?: (string | null);
    };
    "SubscriptionResponseStatusType": (0 | 1 | 2) & (number);
    "TargetUsersJobStatusResponse": {
      /**
       * The status of the job processing the target users.
       */
      "status": components["schemas"]["TargetUsersJobStatusTypes"];
      /**
       * The total number of users in the provided list.
       */
      "total_users": components["schemas"]["UInt32Type"];
      /**
       * The number of users processed so far.
       */
      "processed_users": components["schemas"]["UInt32Type"];
      /**
       * The timestamp when the job was created.
       */
      "created_at": (string | null);
      /**
       * The timestamp when the job was successfully completed.
       */
      "completed_at": (string | null);
      /**
       * The error message if the job failed.
       */
      "error_message": (string | null);
    };
    "TargetUsersJobStatusTypes": (
      0
      | 1
      | 2
      | 3
    ) & (number);
    "TeamMemberResponse": {
      "user": components["schemas"]["UserResponse"];
      "team_id": components["schemas"]["SnowflakeType"];
      "membership_state": components["schemas"]["TeamMembershipStates"];
      "role": components["schemas"]["TeamMemberRoles"];
      "permissions": Array<string>;
    };
    "TeamMemberRoles": ("admin" | "developer" | "read_only") & (string);
    "TeamMembershipStates": (1 | 2) & (number);
    "TeamResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "icon": (string | null);
      "name": string;
      "owner_user_id": components["schemas"]["SnowflakeType"];
      "members": Array<components["schemas"]["TeamMemberResponse"]>;
    };
    "TermsFormFieldResponse": {
      /**
       * Type of form field
       */
      "field_type": "TERMS";
      /**
       * Label shown above field
       */
      "label"?: string;
      /**
       * Optional helper text shown below label
       */
      "description"?: string;
      /**
       * Whether applicant must fill in field
       */
      "required"?: boolean;
      /**
       * Terms applicant must acknowledge
       */
      "values": Array<string>;
      /**
       * Whether applicant accepted terms
       */
      "response"?: boolean;
    };
    "TextDisplayComponentForMessageRequest": __Type158;
    "TextDisplayComponentForModalRequest": __Type158;
    "TextDisplayComponentResponse": {
      "type": 10;
      "id": number;
      "content": string;
    };
    "TextInputComponentForModalRequest": {
      "type": 4;
      "id"?: (number | null);
      "custom_id": string;
      "style": components["schemas"]["TextInputStyleTypes"];
      "label"?: (string | null);
      "value"?: (string | null);
      "placeholder"?: (string | null);
      "required"?: (boolean | null);
      "min_length"?: (number | null);
      "max_length"?: (number | null);
    };
    "TextInputComponentResponse": {
      "type": 4;
      "id": number;
      "custom_id": string;
      "style": components["schemas"]["TextInputStyleTypes"];
      "label": (string | null);
      "value"?: string;
      "placeholder"?: string;
      "required"?: boolean;
      "min_length": (number | null);
      "max_length": (number | null);
    };
    "TextInputFormFieldResponse": {
      /**
       * Type of form field
       */
      "field_type": "TEXT_INPUT";
      /**
       * Label shown above field
       */
      "label"?: string;
      /**
       * Optional helper text shown below label
       */
      "description"?: string;
      /**
       * Whether applicant must fill in field
       */
      "required"?: boolean;
      /**
       * Placeholder text shown in empty input
       */
      "placeholder"?: string;
      /**
       * Applicant's text response
       */
      "response"?: string;
    };
    "TextInputStyleTypes": (1 | 2) & (number);
    "ThreadAutoArchiveDuration": (
      60
      | 1440
      | 4320
      | 10080
    ) & (number);
    "ThreadMemberResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "user_id": components["schemas"]["SnowflakeType"];
      "join_timestamp": string;
      "flags": number;
      "member"?: components["schemas"]["GuildMemberResponse"];
    };
    "ThreadMetadataResponse": {
      "archived": boolean;
      "archive_timestamp": (string | null);
      "auto_archive_duration": components["schemas"]["ThreadAutoArchiveDuration"];
      "locked": boolean;
      "create_timestamp"?: string;
      "invitable"?: boolean;
    };
    "ThreadResponse": __Type157;
    "ThreadSearchResponse": {
      "threads": Array<components["schemas"]["ThreadResponse"]>;
      "members": Array<components["schemas"]["ThreadMemberResponse"]>;
      "has_more": boolean;
      "first_messages"?: Array<components["schemas"]["MessageResponse"]>;
      "total_results": number;
    };
    "ThreadSearchTagSetting": ("match_all" | "match_some") & (string);
    "ThreadSortOrder": (0 | 1) & (number);
    "ThreadSortingMode": (
      "relevance"
      | "creation_time"
      | "last_message_time"
      | "archive_time"
    ) & (string);
    "ThreadsResponse": {
      "threads": Array<components["schemas"]["ThreadResponse"]>;
      "members": Array<components["schemas"]["ThreadMemberResponse"]>;
      "has_more": boolean;
      "first_messages"?: Array<components["schemas"]["MessageResponse"]>;
    };
    "ThumbnailComponentForMessageRequest": {
      "type": 11;
      "id"?: (number | null);
      "description"?: (string | null);
      "spoiler"?: (boolean | null);
      "media": components["schemas"]["UnfurledMediaRequest"];
    };
    "ThumbnailComponentResponse": {
      "type": 11;
      "id": number;
      "media": components["schemas"]["UnfurledMediaResponse"];
      "description": (string | null);
      "spoiler": boolean;
    };
    "TypingIndicatorResponse": Record<string, unknown>;
    "UInt32Type": number;
    "UnbanUserFromGuildRequest": Record<string, unknown>;
    "UnfurledMediaRequest": {
      "url": string;
    };
    "UnfurledMediaRequestWithAttachmentReferenceRequired": {
      "url": string;
    };
    "UnfurledMediaResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "url": string;
      "proxy_url"?: string;
      "width"?: (number | null);
      "height"?: (number | null);
      "placeholder"?: (string | null);
      "placeholder_version"?: (number | null);
      "content_scan_metadata"?: components["schemas"]["ContentScanMetadataResponse"];
      "content_type"?: (string | null);
      "flags"?: number;
      "attachment_id"?: components["schemas"]["SnowflakeType"];
    };
    "UpdateApplicationUserRoleConnectionRequest": {
      "platform_name"?: (string | null);
      "platform_username"?: (string | null);
      "metadata"?: (Record<string, string> | null);
    };
    "UpdateDMRequestPartial": {
      "name"?: (string | null);
    };
    "UpdateDefaultReactionEmojiRequest": {
      "emoji_id"?: (null | components["schemas"]["SnowflakeType"]);
      "emoji_name"?: (string | null);
    };
    "UpdateGroupDMRequestPartial": {
      "name"?: (string | null);
      "icon"?: (string | null);
    };
    "UpdateGuildChannelRequestPartial": {
      "type"?: (null | 0 | 2 | 4 | 5 | 13 | 14 | 15);
      "name"?: string;
      "position"?: (number | null);
      "topic"?: (string | null);
      "bitrate"?: (number | null);
      "user_limit"?: (number | null);
      "nsfw"?: (boolean | null);
      "rate_limit_per_user"?: (number | null);
      "parent_id"?: (null | components["schemas"]["SnowflakeType"]);
      "permission_overwrites"?: (Array<components["schemas"]["ChannelPermissionOverwriteRequest"]> | null);
      "rtc_region"?: (string | null);
      "video_quality_mode"?: (null | components["schemas"]["VideoQualityModes"]);
      "default_auto_archive_duration"?: (null | components["schemas"]["ThreadAutoArchiveDuration"]);
      "default_reaction_emoji"?: (null | components["schemas"]["UpdateDefaultReactionEmojiRequest"]);
      "default_thread_rate_limit_per_user"?: (number | null);
      "default_sort_order"?: (null | components["schemas"]["ThreadSortOrder"]);
      "default_forum_layout"?: (null | components["schemas"]["ForumLayout"]);
      "default_tag_setting"?: (null | components["schemas"]["ThreadSearchTagSetting"]);
      "flags"?: (number | null);
      "available_tags"?: (Array<components["schemas"]["UpdateThreadTagRequest"]> | null);
    };
    "UpdateGuildOnboardingRequest": {
      "prompts"?: (Array<components["schemas"]["UpdateOnboardingPromptRequest"]> | null);
      "enabled"?: (boolean | null);
      "default_channel_ids"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "mode"?: (null | components["schemas"]["GuildOnboardingMode"]);
    };
    "UpdateMessageInteractionCallbackRequest": {
      "type": 6 | 7;
      "data"?: (null | components["schemas"]["IncomingWebhookUpdateForInteractionCallbackRequestPartial"]);
    };
    "UpdateMessageInteractionCallbackResponse": {
      "type": 7;
      "message": components["schemas"]["MessageResponse"];
    };
    "UpdateOnboardingPromptRequest": {
      "title": string;
      "options": [components["schemas"]["OnboardingPromptOptionRequest"], ...Array<components["schemas"]["OnboardingPromptOptionRequest"]>];
      "single_select"?: (boolean | null);
      "required"?: (boolean | null);
      "in_onboarding"?: (boolean | null);
      "type"?: (null | components["schemas"]["OnboardingPromptType"]);
      "id": components["schemas"]["SnowflakeType"];
    };
    "UpdateRolePositionsRequest": {
      "id"?: (null | components["schemas"]["SnowflakeType"]);
      "position"?: (number | null);
    };
    "UpdateRoleRequestPartial": __Type156;
    "UpdateSelfVoiceStateRequestPartial": {
      "request_to_speak_timestamp"?: (string | null);
      "suppress"?: (boolean | null);
      "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
    };
    "UpdateThreadRequestPartial": {
      "name"?: (string | null);
      "archived"?: (boolean | null);
      "locked"?: (boolean | null);
      "invitable"?: (boolean | null);
      "auto_archive_duration"?: (null | components["schemas"]["ThreadAutoArchiveDuration"]);
      "rate_limit_per_user"?: (number | null);
      "flags"?: (number | null);
      "applied_tags"?: ((
        []
        | [components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
        | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
      ) | null);
      "bitrate"?: (number | null);
      "user_limit"?: (number | null);
      "rtc_region"?: (string | null);
      "video_quality_mode"?: (null | components["schemas"]["VideoQualityModes"]);
    };
    "UpdateThreadTagRequest": {
      "name": string;
      "emoji_id"?: (null | components["schemas"]["SnowflakeType"]);
      "emoji_name"?: (string | null);
      "moderated"?: (boolean | null);
      "id"?: (null | components["schemas"]["SnowflakeType"]);
    };
    "UpdateVoiceStateRequestPartial": {
      "suppress"?: (boolean | null);
      "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
    };
    "UserAvatarDecorationResponse": {
      /**
       * the avatar decoration hash
       */
      "asset": string;
      /**
       * id of the avatar decoration's SKU
       */
      "sku_id": (null | components["schemas"]["SnowflakeType"]);
    };
    "UserCollectiblesResponse": {
      /**
       * Object mapping of nameplate data
       */
      "nameplate": (null | components["schemas"]["UserNameplateResponse"]);
    };
    "UserCommunicationDisabledAction": {
      "type": 3;
      "metadata": components["schemas"]["UserCommunicationDisabledActionMetadata"];
    };
    "UserCommunicationDisabledActionMetadata": {
      "duration_seconds"?: (number | null);
    };
    "UserCommunicationDisabledActionMetadataResponse": {
      "duration_seconds": number;
    };
    "UserCommunicationDisabledActionResponse": {
      "type": 3;
      "metadata": components["schemas"]["UserCommunicationDisabledActionMetadataResponse"];
    };
    "UserGuildOnboardingResponse": __Type155;
    "UserNameplateResponse": {
      /**
       * ID of the nameplate SKU
       */
      "sku_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * Path to the nameplate asset
       */
      "asset": string;
      /**
       * The label of this nameplate. Currently unused
       */
      "label": string;
      /**
       * Background color of the nameplate
       */
      "palette": components["schemas"]["NameplatePalette"];
    };
    "UserNotificationSettings": (0 | 1) & (number);
    "UserPIIResponse": {
      /**
       * the user's id
       */
      "id": components["schemas"]["SnowflakeType"];
      /**
       * the user's username, not unique across the platform
       */
      "username": string;
      /**
       * the user's avatar hash
       */
      "avatar": (string | null);
      /**
       * the user's Discord-tag
       */
      "discriminator": string;
      /**
       * the public flags on a user's account
       */
      "public_flags": number;
      /**
       * the flags on a user's account
       */
      "flags": components["schemas"]["Int53Type"];
      /**
       * whether the user belongs to an OAuth2 application
       */
      "bot"?: boolean;
      /**
       * whether the user is an Official Discord System user (part of the urgent message system)
       */
      "system"?: boolean;
      /**
       * the user's banner hash
       */
      "banner"?: (string | null);
      /**
       * the user's banner color encoded as an integer representation of hexadecimal color code
       */
      "accent_color"?: (number | null);
      /**
       * the user's display name, if it is set
       */
      "global_name": (string | null);
      /**
       * data for the user's avatar decoration
       */
      "avatar_decoration_data"?: (null | components["schemas"]["UserAvatarDecorationResponse"]);
      /**
       * data for the user's collectibles
       */
      "collectibles"?: (null | components["schemas"]["UserCollectiblesResponse"]);
      "primary_guild"?: (null | components["schemas"]["UserPrimaryGuildResponse"]);
      "mfa_enabled": boolean;
      "locale": components["schemas"]["AvailableLocalesEnum"];
      "premium_type"?: components["schemas"]["PremiumTypes"];
      "email"?: (string | null);
      "verified"?: boolean;
    };
    "UserPrimaryGuildResponse": {
      /**
       * the id of the user's primary guild
       */
      "identity_guild_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * whether the user is displaying the primary guild's server tag
       */
      "identity_enabled": (boolean | null);
      /**
       * the text of the user's server tag, limited to 4 characters
       */
      "tag": (string | null);
      /**
       * the server tag badge hash
       */
      "badge": (string | null);
    };
    "UserProfileMetadata": __Type154;
    "UserProfileMetadataResponse": __Type153;
    "UserProfileRuleResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "guild_id": components["schemas"]["SnowflakeType"];
      "creator_id": components["schemas"]["SnowflakeType"];
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions": Array<(
        components["schemas"]["BlockMessageActionResponse"]
        | components["schemas"]["FlagToChannelActionResponse"]
        | components["schemas"]["QuarantineUserActionResponse"]
        | components["schemas"]["UserCommunicationDisabledActionResponse"]
      )>;
      "trigger_type": 6;
      "enabled": boolean;
      "exempt_roles": Array<components["schemas"]["SnowflakeType"]>;
      "exempt_channels": Array<components["schemas"]["SnowflakeType"]>;
      "trigger_metadata": components["schemas"]["UserProfileMetadataResponse"];
    };
    "UserProfileUpsertRequest": {
      "name": string;
      "event_type": components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem11]
        | [__ArrayItem11, __ArrayItem11]
        | [__ArrayItem11, __ArrayItem11, __ArrayItem11]
        | [__ArrayItem11, __ArrayItem11, __ArrayItem11, __ArrayItem11]
        | [__ArrayItem11, __ArrayItem11, __ArrayItem11, __ArrayItem11, __ArrayItem11]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type": 6;
      "trigger_metadata": components["schemas"]["UserProfileMetadata"];
    };
    "UserProfileUpsertRequestPartial": {
      "name"?: string;
      "event_type"?: components["schemas"]["AutomodEventType"];
      "actions"?: ((
        [__ArrayItem12]
        | [__ArrayItem12, __ArrayItem12]
        | [__ArrayItem12, __ArrayItem12, __ArrayItem12]
        | [__ArrayItem12, __ArrayItem12, __ArrayItem12, __ArrayItem12]
        | [__ArrayItem12, __ArrayItem12, __ArrayItem12, __ArrayItem12, __ArrayItem12]
      ) | null);
      "enabled"?: (boolean | null);
      "exempt_roles"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "exempt_channels"?: (Array<components["schemas"]["SnowflakeType"]> | null);
      "trigger_type"?: 6;
      "trigger_metadata"?: components["schemas"]["UserProfileMetadata"];
    };
    "UserResponse": {
      /**
       * the user's id
       */
      "id": components["schemas"]["SnowflakeType"];
      /**
       * the user's username, not unique across the platform
       */
      "username": string;
      /**
       * the user's avatar hash
       */
      "avatar": (string | null);
      /**
       * the user's Discord-tag
       */
      "discriminator": string;
      /**
       * the public flags on a user's account
       */
      "public_flags": number;
      /**
       * the flags on a user's account
       */
      "flags": components["schemas"]["Int53Type"];
      /**
       * whether the user belongs to an OAuth2 application
       */
      "bot"?: boolean;
      /**
       * whether the user is an Official Discord System user (part of the urgent message system)
       */
      "system"?: boolean;
      /**
       * the user's banner hash
       */
      "banner"?: (string | null);
      /**
       * the user's banner color encoded as an integer representation of hexadecimal color code
       */
      "accent_color"?: (number | null);
      /**
       * the user's display name, if it is set
       */
      "global_name": (string | null);
      /**
       * data for the user's avatar decoration
       */
      "avatar_decoration_data"?: (null | components["schemas"]["UserAvatarDecorationResponse"]);
      /**
       * data for the user's collectibles
       */
      "collectibles"?: (null | components["schemas"]["UserCollectiblesResponse"]);
      /**
       * the user's primary guild
       */
      "primary_guild": (null | components["schemas"]["UserPrimaryGuildResponse"]);
    };
    "UserSelectComponentForMessageRequest": __Type152;
    "UserSelectComponentForModalRequest": __Type152;
    "UserSelectComponentResponse": {
      "type": 5;
      "id": number;
      "custom_id": string;
      "placeholder"?: string;
      "min_values": number;
      "max_values": number;
      "disabled"?: boolean;
      "default_values"?: Array<components["schemas"]["UserSelectDefaultValueResponse"]>;
    };
    "UserSelectDefaultValue": __Type151;
    "UserSelectDefaultValueResponse": __Type151;
    "VanityURLErrorResponse": {
      "message": string;
      "code": number;
    };
    "VanityURLResponse": {
      "code": (string | null);
      "uses": number;
      "error"?: (null | components["schemas"]["VanityURLErrorResponse"]);
    };
    "VerificationLevels": (
      0
      | 1
      | 2
      | 3
      | 4
    ) & (number);
    "VideoQualityModes": (1 | 2) & (number);
    "VoiceRegionResponse": {
      "id": string;
      "name": string;
      "custom": boolean;
      "deprecated": boolean;
      "optimal": boolean;
    };
    "VoiceScheduledEventCreateRequest": {
      "name": string;
      "description"?: (string | null);
      "image"?: (string | null);
      "scheduled_start_time": string;
      "scheduled_end_time"?: (string | null);
      "privacy_level": components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "entity_type": 2;
      "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event
       */
      "recurrence_rule"?: (null | components["schemas"]["RecurrenceRule"]);
      "entity_metadata"?: (null | components["schemas"]["EntityMetadataVoice"]);
    };
    "VoiceScheduledEventPatchRequestPartial": {
      "status"?: (null | components["schemas"]["GuildScheduledEventStatuses"]);
      "name"?: string;
      "description"?: (string | null);
      "image"?: (string | null);
      "scheduled_start_time"?: string;
      "scheduled_end_time"?: (string | null);
      "entity_type"?: (null | 2);
      "privacy_level"?: components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event
       */
      "recurrence_rule"?: (null | components["schemas"]["RecurrenceRule"]);
      "entity_metadata"?: (null | components["schemas"]["EntityMetadataVoice"]);
    };
    "VoiceScheduledEventResponse": {
      /**
       * ID of the scheduled event
       */
      "id": components["schemas"]["SnowflakeType"];
      /**
       * ID of the guild the scheduled event belongs to
       */
      "guild_id": components["schemas"]["SnowflakeType"];
      /**
       * Name of the scheduled event
       */
      "name": string;
      /**
       * Description of the scheduled event
       */
      "description": (string | null);
      /**
       * Channel ID in which the scheduled event will be hosted, or null if entity type is EXTERNAL
       */
      "channel_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * ID of the user that created the scheduled event
       */
      "creator_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * User that created the scheduled event
       */
      "creator"?: components["schemas"]["UserResponse"];
      /**
       * Cover image hash of the scheduled event
       */
      "image": (string | null);
      /**
       * When the scheduled event will start
       */
      "scheduled_start_time": string;
      /**
       * When the scheduled event will end, or null if no end time
       */
      "scheduled_end_time": (string | null);
      /**
       * Status of the scheduled event
       */
      "status": components["schemas"]["GuildScheduledEventStatuses"];
      /**
       * Type of hosting entity associated with the scheduled event
       */
      "entity_type": 2;
      /**
       * ID of the hosting entity associated with the scheduled event
       */
      "entity_id": (null | components["schemas"]["SnowflakeType"]);
      /**
       * Recurrence rule for the scheduled event, or null if not recurring
       */
      "recurrence_rule": (null | components["schemas"]["RecurrenceRuleResponse"]);
      /**
       * Number of users subscribed to the scheduled event
       */
      "user_count"?: number;
      /**
       * Privacy level of the scheduled event
       */
      "privacy_level": components["schemas"]["GuildScheduledEventPrivacyLevels"];
      "user_rsvp"?: (null | components["schemas"]["ScheduledEventUserResponse"]);
      "guild_scheduled_event_exceptions": Array<components["schemas"]["GuildScheduledEventExceptionResponse"]>;
      "entity_metadata": (null | components["schemas"]["EntityMetadataVoiceResponse"]);
    };
    "VoiceStateResponse": {
      "channel_id": (null | components["schemas"]["SnowflakeType"]);
      "deaf": boolean;
      "guild_id": (null | components["schemas"]["SnowflakeType"]);
      "member"?: components["schemas"]["GuildMemberResponse"];
      "mute": boolean;
      "request_to_speak_timestamp": (string | null);
      "suppress": boolean;
      "self_stream": (boolean | null);
      "self_deaf": boolean;
      "self_mute": boolean;
      "self_video": boolean;
      "session_id": string;
      "user_id": components["schemas"]["SnowflakeType"];
    };
    "WebhookSlackEmbed": {
      "title"?: (string | null);
      "title_link"?: (string | null);
      "text"?: (string | null);
      "color"?: (string | null);
      "ts"?: (number | null);
      "pretext"?: (string | null);
      "footer"?: (string | null);
      "footer_icon"?: (string | null);
      "author_name"?: (string | null);
      "author_link"?: (string | null);
      "author_icon"?: (string | null);
      "image_url"?: (string | null);
      "thumb_url"?: (string | null);
      "fields"?: (Array<components["schemas"]["WebhookSlackEmbedField"]> | null);
    };
    "WebhookSlackEmbedField": {
      "name"?: (string | null);
      "value"?: (string | null);
      "inline"?: (boolean | null);
    };
    "WebhookSourceChannelResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
    };
    "WebhookSourceGuildResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "icon": (string | null);
      "name": string;
    };
    "WebhookTypes": (1 | 2 | 3) & (number);
    "WelcomeMessageResponse": {
      "author_ids": Array<components["schemas"]["SnowflakeType"]>;
      "message": string;
    };
    "WelcomeScreenPatchRequestPartial": {
      "description"?: (string | null);
      "welcome_channels"?: ((
        []
        | [components["schemas"]["GuildWelcomeChannel"]]
        | [components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"]]
        | [components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"]]
        | [components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"]]
        | [components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"], components["schemas"]["GuildWelcomeChannel"]]
      ) | null);
      "enabled"?: (boolean | null);
    };
    "WidgetActivity": {
      "name": string;
    };
    "WidgetChannel": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "position": number;
    };
    "WidgetImageStyles": (
      "shield"
      | "banner1"
      | "banner2"
      | "banner3"
      | "banner4"
    ) & (string);
    "WidgetMember": {
      "id": string;
      "username": string;
      "discriminator": components["schemas"]["WidgetUserDiscriminator"];
      "avatar": null;
      "status": string;
      "avatar_url": string;
      "activity"?: components["schemas"]["WidgetActivity"];
      "deaf"?: boolean;
      "mute"?: boolean;
      "self_deaf"?: boolean;
      "self_mute"?: boolean;
      "suppress"?: boolean;
      "channel_id"?: components["schemas"]["SnowflakeType"];
    };
    "WidgetResponse": {
      "id": components["schemas"]["SnowflakeType"];
      "name": string;
      "instant_invite": (string | null);
      "channels": Array<components["schemas"]["WidgetChannel"]>;
      "members": Array<components["schemas"]["WidgetMember"]>;
      "presence_count": number;
    };
    "WidgetSettingsResponse": {
      "enabled": boolean;
      "channel_id": (null | components["schemas"]["SnowflakeType"]);
    };
    "WidgetUserDiscriminator": ("0000") & (string);
    /**
     * A single error, either for an API response or a specific field.
     */
    "Error": {
      /**
       * Discord internal error code. See error code reference
       */
      "code": number;
      /**
       * Human-readable error message
       */
      "message": string;
    };
    "InnerErrors": {
      /**
       * The list of errors for this field
       */
      "_errors": Array<components["schemas"]["Error"]>;
    };
    "ErrorDetails": (__Container13 | components["schemas"]["InnerErrors"]);
    /**
     * Errors object returned by the Discord API
     */
    "ErrorResponse": (components["schemas"]["Error"]) & ({
      "errors"?: components["schemas"]["ErrorDetails"];
    }) & (Record<string, unknown>);
    /**
     * Ratelimit error object returned by the Discord API
     */
    "RatelimitedResponse": (components["schemas"]["Error"]) & ({
      /**
       * The number of seconds to wait before retrying your request
       */
      "retry_after": number;
      /**
       * Whether you are being ratelimited by the global ratelimit or a per-endpoint ratelimit
       */
      "global": boolean;
    }) & (Record<string, unknown>);
  };
  responses: {
    /**
     * Client error response
     */
    "ClientErrorResponse": {
      headers: {
        [name: string]: unknown;
        /**
         * The maximum number of requests that can be made in the current ratelimit window
         */
        "X-RateLimit-Limit"?: number;
        /**
         * The number of requests remaining in the current ratelimit window
         */
        "X-RateLimit-Remaining"?: number;
        /**
         * A unix timestamp in seconds at which the current ratelimit window resets
         */
        "X-RateLimit-Reset"?: number;
        /**
         * The duration in seconds until the current ratelimit window resets
         */
        "X-RateLimit-Reset-After"?: number;
        /**
         * The bucket that the request belongs to
         */
        "X-RateLimit-Bucket"?: string;
      };
      content: {
        "application/json": components["schemas"]["ErrorResponse"];
      };
    };
    /**
     * Client ratelimited response
     */
    "ClientRatelimitedResponse": {
      headers: {
        [name: string]: unknown;
        /**
         * The maximum number of requests that can be made in the current ratelimit window
         */
        "X-RateLimit-Limit"?: number;
        /**
         * The number of requests remaining in the current ratelimit window
         */
        "X-RateLimit-Remaining"?: number;
        /**
         * A unix timestamp in seconds at which the current ratelimit window resets
         */
        "X-RateLimit-Reset"?: number;
        /**
         * The duration in seconds until the current ratelimit window resets
         */
        "X-RateLimit-Reset-After"?: number;
        /**
         * The bucket that the request belongs to
         */
        "X-RateLimit-Bucket"?: string;
      };
      content: {
        "application/json": components["schemas"]["RatelimitedResponse"];
      };
    };
  };
  parameters: never;
  requestBodies: never;
  headers: {
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit": number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining": number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset": number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After": number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket": string;
  };
  pathItems: never;
}
export interface paths {
  "/applications/@me": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for get_my_application
         */
        200: __Type47;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: __EmptyParameters;
      requestBody: __Type150;
      responses: {
        /**
         * 200 response for update_my_application
         */
        200: __Type47;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}": {
    parameters: __Type28;
    get: {
      parameters: paths["/applications/{application_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_application
         */
        200: __Type47;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/applications/{application_id}"]["parameters"];
      requestBody: __Type150;
      responses: {
        /**
         * 200 response for update_application
         */
        200: __Type47;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/activity-instances/{instance_id}": {
    parameters: {
      path: {
        "application_id": components["schemas"]["SnowflakeType"];
        "instance_id": string;
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/applications/{application_id}/activity-instances/{instance_id}"]["parameters"];
      responses: {
        /**
         * 200 response for applications_get_activity_instance
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["EmbeddedActivityInstance"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/attachment": {
    parameters: __Type28;
    post: {
      parameters: paths["/applications/{application_id}/attachment"]["parameters"];
      requestBody: {
        content: {
          "multipart/form-data": {
            "file": string;
          };
        };
      };
      responses: {
        /**
         * 200 response for upload_application_attachment
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["ActivitiesAttachmentResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/commands": {
    parameters: __Type28;
    get: {
      parameters: {
        path: __Type27;
        query?: __Type144;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_application_commands
         */
        200: __Type141;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    put: {
      parameters: paths["/applications/{application_id}/commands"]["parameters"];
      requestBody: __Type143;
      responses: {
        /**
         * 200 response for bulk_set_application_commands
         */
        200: __Type141;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/applications/{application_id}/commands"]["parameters"];
      requestBody: __Type139;
      responses: {
        /**
         * 200 response for create_application_command
         */
        200: __Type133;
        /**
         * 201 response for create_application_command
         */
        201: __Type133;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/commands/{command_id}": {
    parameters: {
      path: {
        "application_id": components["schemas"]["SnowflakeType"];
        "command_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/applications/{application_id}/commands/{command_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_application_command
         */
        200: __Type133;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/applications/{application_id}/commands/{command_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_application_command
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/applications/{application_id}/commands/{command_id}"]["parameters"];
      requestBody: __Type135;
      responses: {
        /**
         * 200 response for update_application_command
         */
        200: __Type133;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/emojis": {
    parameters: __Type28;
    get: {
      parameters: paths["/applications/{application_id}/emojis"]["parameters"];
      responses: {
        /**
         * 200 response for list_application_emojis
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["ListApplicationEmojisResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/applications/{application_id}/emojis"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name": string;
            "image": string;
          };
        };
      };
      responses: {
        /**
         * 201 response for create_application_emoji
         */
        201: __Type108;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/emojis/{emoji_id}": {
    parameters: {
      path: {
        "application_id": components["schemas"]["SnowflakeType"];
        "emoji_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/applications/{application_id}/emojis/{emoji_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_application_emoji
         */
        200: __Type108;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/applications/{application_id}/emojis/{emoji_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_application_emoji
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/applications/{application_id}/emojis/{emoji_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name"?: string;
          };
        };
      };
      responses: {
        /**
         * 200 response for update_application_emoji
         */
        200: __Type108;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/entitlements": {
    parameters: __Type28;
    get: {
      parameters: {
        path: __Type27;
        query?: {
          "user_id"?: components["schemas"]["SnowflakeType"];
          "sku_ids"?: (string | Array<(null | components["schemas"]["SnowflakeType"])>);
          "guild_id"?: components["schemas"]["SnowflakeType"];
          "before"?: components["schemas"]["SnowflakeType"];
          "after"?: components["schemas"]["SnowflakeType"];
          "limit"?: number;
          "exclude_ended"?: boolean;
          "exclude_deleted"?: boolean;
          "only_active"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_entitlements
         */
        200: __Type30;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/applications/{application_id}/entitlements"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["CreateEntitlementRequestData"];
        };
      };
      responses: {
        /**
         * 200 response for create_entitlement
         */
        200: __Type148;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/entitlements/{entitlement_id}": {
    parameters: __Type146;
    get: {
      parameters: paths["/applications/{application_id}/entitlements/{entitlement_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_entitlement
         */
        200: __Type148;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/applications/{application_id}/entitlements/{entitlement_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_entitlement
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/entitlements/{entitlement_id}/consume": {
    parameters: __Type146;
    post: {
      parameters: paths["/applications/{application_id}/entitlements/{entitlement_id}/consume"]["parameters"];
      responses: {
        /**
         * 204 response for consume_entitlement
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/guilds/{guild_id}/commands": {
    parameters: __Type137;
    get: {
      parameters: {
        path: __Type136;
        query?: __Type144;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_guild_application_commands
         */
        200: __Type141;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    put: {
      parameters: paths["/applications/{application_id}/guilds/{guild_id}/commands"]["parameters"];
      requestBody: __Type143;
      responses: {
        /**
         * 200 response for bulk_set_guild_application_commands
         */
        200: __Type141;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/applications/{application_id}/guilds/{guild_id}/commands"]["parameters"];
      requestBody: __Type139;
      responses: {
        /**
         * 200 response for create_guild_application_command
         */
        200: __Type133;
        /**
         * 201 response for create_guild_application_command
         */
        201: __Type133;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/guilds/{guild_id}/commands/permissions": {
    parameters: __Type137;
    get: {
      parameters: paths["/applications/{application_id}/guilds/{guild_id}/commands/permissions"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_application_command_permissions
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": Array<components["schemas"]["CommandPermissionsResponse"]>;
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/guilds/{guild_id}/commands/{command_id}": {
    parameters: __Type131;
    get: {
      parameters: paths["/applications/{application_id}/guilds/{guild_id}/commands/{command_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_application_command
         */
        200: __Type133;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/applications/{application_id}/guilds/{guild_id}/commands/{command_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_application_command
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/applications/{application_id}/guilds/{guild_id}/commands/{command_id}"]["parameters"];
      requestBody: __Type135;
      responses: {
        /**
         * 200 response for update_guild_application_command
         */
        200: __Type133;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/guilds/{guild_id}/commands/{command_id}/permissions": {
    parameters: __Type131;
    get: {
      parameters: paths["/applications/{application_id}/guilds/{guild_id}/commands/{command_id}/permissions"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_application_command_permissions
         */
        200: __Type129;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    put: {
      parameters: paths["/applications/{application_id}/guilds/{guild_id}/commands/{command_id}/permissions"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "permissions"?: (Array<components["schemas"]["ApplicationCommandPermission"]> | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for set_guild_application_command_permissions
         */
        200: __Type129;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/applications/{application_id}/role-connections/metadata": {
    parameters: __Type28;
    get: {
      parameters: paths["/applications/{application_id}/role-connections/metadata"]["parameters"];
      responses: {
        /**
         * 200 response for get_application_role_connections_metadata
         */
        200: __Type127;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    put: {
      parameters: paths["/applications/{application_id}/role-connections/metadata"]["parameters"];
      requestBody: {
        content: {
          "application/json": ((
            []
            | [components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"]]
            | [components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"]]
            | [components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"]]
            | [components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"]]
            | [components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"], components["schemas"]["ApplicationRoleConnectionsMetadataItemRequest"]]
          ) | null);
        };
      };
      responses: {
        /**
         * 200 response for update_application_role_connections_metadata
         */
        200: __Type127;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}": {
    parameters: __Type36;
    get: {
      parameters: paths["/channels/{channel_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_channel
         */
        200: __Type125;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}"]["parameters"];
      responses: {
        /**
         * 200 response for delete_channel
         */
        200: __Type125;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/channels/{channel_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": (
            components["schemas"]["UpdateDMRequestPartial"]
            | components["schemas"]["UpdateGroupDMRequestPartial"]
            | components["schemas"]["UpdateGuildChannelRequestPartial"]
            | components["schemas"]["UpdateThreadRequestPartial"]
          );
        };
      };
      responses: {
        /**
         * 200 response for update_channel
         */
        200: __Type125;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/followers": {
    parameters: __Type36;
    post: {
      parameters: paths["/channels/{channel_id}/followers"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "webhook_channel_id": components["schemas"]["SnowflakeType"];
          };
        };
      };
      responses: {
        /**
         * 200 response for follow_channel
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["ChannelFollowerResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/invites": {
    parameters: __Type36;
    get: {
      parameters: paths["/channels/{channel_id}/invites"]["parameters"];
      responses: {
        /**
         * 200 response for list_channel_invites
         */
        200: __Type106;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/channels/{channel_id}/invites"]["parameters"];
      requestBody: {
        content: {
          "application/json": (components["schemas"]["CreateGroupDMInviteRequest"] | components["schemas"]["CreateGuildInviteRequest"]);
          "application/x-www-form-urlencoded": (components["schemas"]["CreateGroupDMInviteRequest"] | components["schemas"]["CreateGuildInviteRequest"]);
          "multipart/form-data": ((components["schemas"]["CreateGroupDMInviteRequest"] | components["schemas"]["CreateGuildInviteRequest"])) & ({
            "target_users_file"?: string;
          });
        };
      };
      responses: {
        /**
         * 200 response for create_channel_invite
         */
        200: __Type58;
        /**
         * 204 response for create_channel_invite
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages": {
    parameters: __Type36;
    get: {
      parameters: {
        path: __Type35;
        query?: {
          "around"?: components["schemas"]["SnowflakeType"];
          "before"?: components["schemas"]["SnowflakeType"];
          "after"?: components["schemas"]["SnowflakeType"];
          "limit"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_messages
         */
        200: __Type119;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/channels/{channel_id}/messages"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["MessageCreateRequest"];
          "application/x-www-form-urlencoded": components["schemas"]["MessageCreateRequest"];
          "multipart/form-data": (components["schemas"]["MessageCreateRequest"]) & (__Type6);
        };
      };
      responses: {
        /**
         * 200 response for create_message
         */
        200: __Type5;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/bulk-delete": {
    parameters: __Type36;
    post: {
      parameters: paths["/channels/{channel_id}/messages/bulk-delete"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "messages": [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], ...Array<components["schemas"]["SnowflakeType"]>];
          };
        };
      };
      responses: {
        /**
         * 204 response for bulk_delete_messages
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/pins": {
    parameters: __Type36;
    get: {
      parameters: __Type112;
      responses: {
        /**
         * 200 response for list_pins
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["PinnedMessagesResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/pins/{message_id}": {
    parameters: __Type116;
    put: {
      parameters: paths["/channels/{channel_id}/messages/pins/{message_id}"]["parameters"];
      responses: {
        /**
         * 204 response for create_pin
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}/messages/pins/{message_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_pin
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/{message_id}": {
    parameters: __Type116;
    get: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_message
         */
        200: __Type5;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_message
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["MessageEditRequestPartial"];
          "application/x-www-form-urlencoded": components["schemas"]["MessageEditRequestPartial"];
          "multipart/form-data": (components["schemas"]["MessageEditRequestPartial"]) & (__Type6);
        };
      };
      responses: {
        /**
         * 200 response for update_message
         */
        200: __Type5;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/{message_id}/crosspost": {
    parameters: __Type116;
    post: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}/crosspost"]["parameters"];
      responses: {
        /**
         * 200 response for crosspost_message
         */
        200: __Type5;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/{message_id}/reactions": {
    parameters: __Type116;
    delete: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}/reactions"]["parameters"];
      responses: {
        /**
         * 204 response for delete_all_message_reactions
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}": {
    parameters: __Type123;
    get: {
      parameters: {
        path: __Type122;
        query?: {
          "after"?: components["schemas"]["SnowflakeType"];
          "limit"?: number;
          "type"?: components["schemas"]["ReactionTypes"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_message_reactions_by_emoji
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": Array<components["schemas"]["UserResponse"]>;
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_all_message_reactions_by_emoji
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}/@me": {
    parameters: __Type123;
    put: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}/@me"]["parameters"];
      responses: {
        /**
         * 204 response for add_my_message_reaction
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}/@me"]["parameters"];
      responses: {
        /**
         * 204 response for delete_my_message_reaction
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}/{user_id}": {
    parameters: {
      path: {
        "channel_id": components["schemas"]["SnowflakeType"];
        "message_id": components["schemas"]["SnowflakeType"];
        "emoji_name": string;
        "user_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    delete: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}/reactions/{emoji_name}/{user_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_user_message_reaction
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/messages/{message_id}/threads": {
    parameters: __Type116;
    post: {
      parameters: paths["/channels/{channel_id}/messages/{message_id}/threads"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["CreateTextThreadWithMessageRequest"];
        };
      };
      responses: {
        /**
         * 201 response for create_thread_from_message
         */
        201: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["ThreadResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/permissions/member/{user_id}": {
    parameters: {
      path: __Type121;
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Returns the fully cascaded permissions for a member in this channel, applying their roles and the channel's permission overwrites.
     */
    get: {
      parameters: {
        path: __Type121;
        query?: {
          /**
           * Whether to apply implicit-permission computations. Defaults to true; pass false for the raw explicit permissions.
           */
          "implicit"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_channel_member_permissions
         */
        200: __Type98;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/permissions/role/{role_id}": {
    parameters: {
      path: __Type120;
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Returns the permissions a role grants in this channel, applying the channel's permission overwrites on top of the role's guild-level permissions.
     */
    get: {
      parameters: {
        path: __Type120;
        query?: {
          /**
           * Whether to apply implicit-permission computations. Defaults to true. Pass false for the raw explicit permissions.
           */
          "implicit"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_channel_role_permissions
         */
        200: __Type98;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/permissions/{overwrite_id}": {
    parameters: {
      path: {
        "channel_id": components["schemas"]["SnowflakeType"];
        "overwrite_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    put: {
      parameters: paths["/channels/{channel_id}/permissions/{overwrite_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "type"?: (null | components["schemas"]["ChannelPermissionOverwrites"]);
            "allow"?: (number | null);
            "deny"?: (number | null);
          };
        };
      };
      responses: {
        /**
         * 204 response for set_channel_permission_overwrite
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}/permissions/{overwrite_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_channel_permission_overwrite
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/pins": {
    parameters: __Type36;
    get: {
      parameters: paths["/channels/{channel_id}/pins"]["parameters"];
      responses: {
        /**
         * 200 response for deprecated_list_pins
         */
        200: __Type119;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/pins/{message_id}": {
    parameters: __Type116;
    put: {
      parameters: paths["/channels/{channel_id}/pins/{message_id}"]["parameters"];
      responses: {
        /**
         * 204 response for deprecated_create_pin
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}/pins/{message_id}"]["parameters"];
      responses: {
        /**
         * 204 response for deprecated_delete_pin
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/polls/{message_id}/answers/{answer_id}": {
    parameters: {
      path: __Type117;
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        path: __Type117;
        query?: {
          "after"?: components["schemas"]["SnowflakeType"];
          "limit"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_answer_voters
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["PollAnswerDetailsResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/polls/{message_id}/expire": {
    parameters: __Type116;
    post: {
      parameters: paths["/channels/{channel_id}/polls/{message_id}/expire"]["parameters"];
      responses: {
        /**
         * 200 response for poll_expire
         */
        200: __Type5;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/recipients/{user_id}": {
    parameters: __Type114;
    put: {
      parameters: paths["/channels/{channel_id}/recipients/{user_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "access_token"?: (string | null);
            "nick"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 201 response for add_group_dm_user
         */
        201: __Type24;
        /**
         * 204 response for add_group_dm_user
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}/recipients/{user_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_group_dm_user
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/send-soundboard-sound": {
    parameters: __Type36;
    post: {
      parameters: paths["/channels/{channel_id}/send-soundboard-sound"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["SoundboardSoundSendRequest"];
        };
      };
      responses: {
        /**
         * 204 response for send_soundboard_sound
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/thread-members": {
    parameters: __Type36;
    get: {
      parameters: {
        path: __Type35;
        query?: {
          "with_member"?: boolean;
          "limit"?: number;
          "after"?: components["schemas"]["SnowflakeType"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_thread_members
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": Array<components["schemas"]["ThreadMemberResponse"]>;
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/thread-members/@me": {
    parameters: __Type36;
    put: {
      parameters: paths["/channels/{channel_id}/thread-members/@me"]["parameters"];
      responses: {
        /**
         * 204 response for join_thread
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}/thread-members/@me"]["parameters"];
      responses: {
        /**
         * 204 response for leave_thread
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/thread-members/{user_id}": {
    parameters: __Type114;
    get: {
      parameters: {
        path: __Type113;
        query?: {
          "with_member"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_thread_member
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["ThreadMemberResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    put: {
      parameters: paths["/channels/{channel_id}/thread-members/{user_id}"]["parameters"];
      responses: {
        /**
         * 204 response for add_thread_member
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/channels/{channel_id}/thread-members/{user_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_thread_member
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/threads": {
    parameters: __Type36;
    post: {
      parameters: paths["/channels/{channel_id}/threads"]["parameters"];
      requestBody: {
        content: {
          "application/json": (components["schemas"]["CreateForumThreadRequest"] | components["schemas"]["CreateTextThreadWithoutMessageRequest"]);
          "application/x-www-form-urlencoded": (components["schemas"]["CreateForumThreadRequest"] | components["schemas"]["CreateTextThreadWithoutMessageRequest"]);
          "multipart/form-data": (components["schemas"]["CreateForumThreadRequest"] | components["schemas"]["CreateTextThreadWithoutMessageRequest"]);
        };
      };
      responses: {
        /**
         * 201 response for create_thread
         */
        201: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["CreatedThreadResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/threads/archived/private": {
    parameters: __Type36;
    get: {
      parameters: __Type112;
      responses: {
        /**
         * 200 response for list_private_archived_threads
         */
        200: __Type71;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/threads/archived/public": {
    parameters: __Type36;
    get: {
      parameters: __Type112;
      responses: {
        /**
         * 200 response for list_public_archived_threads
         */
        200: __Type71;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/threads/search": {
    parameters: __Type36;
    get: {
      parameters: {
        path: __Type35;
        query?: {
          "name"?: string;
          "slop"?: number;
          "min_id"?: components["schemas"]["SnowflakeType"];
          "max_id"?: components["schemas"]["SnowflakeType"];
          "tag"?: (string | Array<components["schemas"]["SnowflakeType"]>);
          "tag_setting"?: components["schemas"]["ThreadSearchTagSetting"];
          "archived"?: boolean;
          "sort_by"?: components["schemas"]["ThreadSortingMode"];
          "sort_order"?: components["schemas"]["SortingOrder"];
          "limit"?: number;
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for thread_search
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["ThreadSearchResponse"];
          };
        };
        /**
         * 202 response for thread_search
         */
        202: __Type100;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/typing": {
    parameters: __Type36;
    post: {
      parameters: paths["/channels/{channel_id}/typing"]["parameters"];
      responses: {
        /**
         * 200 response for trigger_typing_indicator
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["TypingIndicatorResponse"];
          };
        };
        /**
         * 204 response for trigger_typing_indicator
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/users/@me/threads/archived/private": {
    parameters: __Type36;
    get: {
      parameters: {
        path: __Type35;
        query?: {
          "before"?: components["schemas"]["SnowflakeType"];
          "limit"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_my_private_archived_threads
         */
        200: __Type71;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/voice-status": {
    parameters: __Type36;
    /**
     * Set a voice channel's status.
     */
    put: {
      parameters: paths["/channels/{channel_id}/voice-status"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            /**
             * The new voice channel status
             */
            "status"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 204 response for update_voice_channel_status
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/channels/{channel_id}/webhooks": {
    parameters: __Type36;
    get: {
      parameters: paths["/channels/{channel_id}/webhooks"]["parameters"];
      responses: {
        /**
         * 200 response for list_channel_webhooks
         */
        200: __Type65;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/channels/{channel_id}/webhooks"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name": string;
            "avatar"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for create_webhook
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildIncomingWebhookResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/gateway": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for get_gateway
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GatewayResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/gateway/bot": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for get_bot_gateway
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GatewayBotResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/templates/{code}": {
    parameters: __Type56;
    get: {
      parameters: paths["/guilds/templates/{code}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_template
         */
        200: __Type73;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}": {
    parameters: __Type22;
    get: {
      parameters: {
        path: __Type21;
        query?: {
          "with_counts"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_guild
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildWithCountsResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["GuildPatchRequestPartial"];
        };
      };
      responses: {
        /**
         * 200 response for update_guild
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/audit-logs": {
    parameters: __Type22;
    get: {
      parameters: {
        path: __Type21;
        query?: {
          "user_id"?: components["schemas"]["SnowflakeType"];
          "target_id"?: components["schemas"]["SnowflakeType"];
          "action_type"?: components["schemas"]["AuditLogActionTypes"];
          "before"?: components["schemas"]["SnowflakeType"];
          "after"?: components["schemas"]["SnowflakeType"];
          "limit"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_guild_audit_log_entries
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildAuditLogResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/auto-moderation/rules": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/auto-moderation/rules"]["parameters"];
      responses: {
        /**
         * 200 response for list_auto_moderation_rules
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<(
              components["schemas"]["DefaultKeywordRuleResponse"]
              | components["schemas"]["KeywordRuleResponse"]
              | components["schemas"]["MLSpamRuleResponse"]
              | components["schemas"]["MentionSpamRuleResponse"]
              | components["schemas"]["UserProfileRuleResponse"]
              | null
            )> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/guilds/{guild_id}/auto-moderation/rules"]["parameters"];
      requestBody: {
        content: {
          "application/json": (
            components["schemas"]["DefaultKeywordListUpsertRequest"]
            | components["schemas"]["KeywordUpsertRequest"]
            | components["schemas"]["MLSpamUpsertRequest"]
            | components["schemas"]["MentionSpamUpsertRequest"]
            | components["schemas"]["UserProfileUpsertRequest"]
          );
        };
      };
      responses: {
        /**
         * 200 response for create_auto_moderation_rule
         */
        200: __Type110;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/auto-moderation/rules/{rule_id}": {
    parameters: {
      path: {
        "guild_id": components["schemas"]["SnowflakeType"];
        "rule_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/guilds/{guild_id}/auto-moderation/rules/{rule_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_auto_moderation_rule
         */
        200: __Type110;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/auto-moderation/rules/{rule_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_auto_moderation_rule
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/auto-moderation/rules/{rule_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": (
            components["schemas"]["DefaultKeywordListUpsertRequestPartial"]
            | components["schemas"]["KeywordUpsertRequestPartial"]
            | components["schemas"]["MLSpamUpsertRequestPartial"]
            | components["schemas"]["MentionSpamUpsertRequestPartial"]
            | components["schemas"]["UserProfileUpsertRequestPartial"]
          );
        };
      };
      responses: {
        /**
         * 200 response for update_auto_moderation_rule
         */
        200: __Type110;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/bans": {
    parameters: __Type22;
    get: {
      parameters: {
        path: __Type21;
        query?: {
          "limit"?: number;
          "before"?: components["schemas"]["SnowflakeType"];
          "after"?: components["schemas"]["SnowflakeType"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_guild_bans
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<components["schemas"]["GuildBanResponse"]> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/bans/{user_id}": {
    parameters: __Type69;
    get: {
      parameters: paths["/guilds/{guild_id}/bans/{user_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_ban
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildBanResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    put: {
      parameters: paths["/guilds/{guild_id}/bans/{user_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["BanUserFromGuildRequest"];
        };
      };
      responses: {
        /**
         * 204 response for ban_user_from_guild
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/bans/{user_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["UnbanUserFromGuildRequest"];
        };
      };
      responses: {
        /**
         * 204 response for unban_user_from_guild
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/bulk-ban": {
    parameters: __Type22;
    post: {
      parameters: paths["/guilds/{guild_id}/bulk-ban"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["BulkBanUsersRequest"];
        };
      };
      responses: {
        /**
         * 200 response for bulk_ban_users_from_guild
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["BulkBanUsersResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/channels": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/channels"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_channels
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<(
              components["schemas"]["GuildChannelResponse"]
              | components["schemas"]["PrivateChannelResponse"]
              | components["schemas"]["PrivateGroupChannelResponse"]
              | components["schemas"]["ThreadResponse"]
            )> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/guilds/{guild_id}/channels"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["CreateGuildChannelRequest"];
        };
      };
      responses: {
        /**
         * 201 response for create_guild_channel
         */
        201: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildChannelResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/channels"]["parameters"];
      requestBody: {
        content: {
          "application/json": Array<{
            "id"?: (null | components["schemas"]["SnowflakeType"]);
            "position"?: (number | null);
            "parent_id"?: (null | components["schemas"]["SnowflakeType"]);
            "lock_permissions"?: (boolean | null);
          }>;
        };
      };
      responses: {
        /**
         * 204 response for bulk_update_guild_channels
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/emojis": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/emojis"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_emojis
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<components["schemas"]["EmojiResponse"]> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/guilds/{guild_id}/emojis"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name": string;
            "image": string;
            "roles"?: (Array<(null | components["schemas"]["SnowflakeType"])> | null);
          };
        };
      };
      responses: {
        /**
         * 201 response for create_guild_emoji
         */
        201: __Type108;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/emojis/{emoji_id}": {
    parameters: {
      path: {
        "guild_id": components["schemas"]["SnowflakeType"];
        "emoji_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/guilds/{guild_id}/emojis/{emoji_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_emoji
         */
        200: __Type108;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/emojis/{emoji_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_emoji
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/emojis/{emoji_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name"?: string;
            "roles"?: (Array<(null | components["schemas"]["SnowflakeType"])> | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for update_guild_emoji
         */
        200: __Type108;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/incident-actions": {
    parameters: {
      path: {
        /**
         * The ID of the guild
         */
        "guild_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Modifies the incident actions of the guild
     */
    put: {
      parameters: paths["/guilds/{guild_id}/incident-actions"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["GuildIncidentActionsRequest"];
        };
      };
      responses: {
        /**
         * 200 response for update_guild_incident_actions
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildIncidentsDataResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/integrations": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/integrations"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_integrations
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<(components["schemas"]["DiscordIntegrationResponse"] | components["schemas"]["ExternalConnectionIntegrationResponse"] | components["schemas"]["GuildSubscriptionIntegrationResponse"])> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/integrations/{integration_id}": {
    parameters: {
      path: {
        "guild_id": components["schemas"]["SnowflakeType"];
        "integration_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/integrations/{integration_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_integration
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/invites": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/invites"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_invites
         */
        200: __Type106;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/members": {
    parameters: __Type22;
    get: {
      parameters: {
        path: __Type21;
        query?: {
          "limit"?: number;
          "after"?: components["schemas"]["SnowflakeType"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_guild_members
         */
        200: __Type104;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/members/@me": {
    parameters: __Type22;
    patch: {
      parameters: paths["/guilds/{guild_id}/members/@me"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "nick"?: (string | null);
            "avatar"?: (string | null);
            "bio"?: (string | null);
            "banner"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for update_my_guild_member
         */
        200: __Type20;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/members/search": {
    parameters: __Type22;
    get: {
      parameters: {
        path: __Type21;
        query: {
          "limit"?: number;
          "query": string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for search_guild_members
         */
        200: __Type104;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/members/{user_id}": {
    parameters: __Type69;
    get: {
      parameters: paths["/guilds/{guild_id}/members/{user_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_member
         */
        200: __Type102;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    put: {
      parameters: paths["/guilds/{guild_id}/members/{user_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["BotAddGuildMemberRequest"];
        };
      };
      responses: {
        /**
         * 201 response for add_guild_member
         */
        201: __Type102;
        /**
         * 204 response for add_guild_member
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/members/{user_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_member
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/members/{user_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "nick"?: (string | null);
            "roles"?: (Array<(null | components["schemas"]["SnowflakeType"])> | null);
            "mute"?: (boolean | null);
            "deaf"?: (boolean | null);
            "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
            "communication_disabled_until"?: (string | null);
            "flags"?: (number | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for update_guild_member
         */
        200: __Type102;
        /**
         * 204 response for update_guild_member
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/members/{user_id}/roles/{role_id}": {
    parameters: {
      path: {
        "guild_id": components["schemas"]["SnowflakeType"];
        "user_id": components["schemas"]["SnowflakeType"];
        "role_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    put: {
      parameters: paths["/guilds/{guild_id}/members/{user_id}/roles/{role_id}"]["parameters"];
      responses: {
        /**
         * 204 response for add_guild_member_role
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/members/{user_id}/roles/{role_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_member_role
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/messages/search": {
    parameters: __Type22;
    get: {
      parameters: {
        path: __Type21;
        query?: {
          "sort_by"?: components["schemas"]["SortingMode"];
          "sort_order"?: components["schemas"]["SortingOrder"];
          /**
           * Text to search for. Matches messages containing these words within slop positions of each other.
           */
          "content"?: string;
          /**
           * How many positions apart or out of order the words in content can be and still match. 0 matches the exact phrase; higher values, up to 100, match words further apart.
           */
          "slop"?: number;
          "author_id"?: Array<components["schemas"]["SnowflakeType"]>;
          "author_type"?: (
            []
            | [components["schemas"]["AuthorType"]]
            | [components["schemas"]["AuthorType"], components["schemas"]["AuthorType"]]
            | [components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"]]
            | [components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"]]
            | [components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"]]
            | [components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"], components["schemas"]["AuthorType"]]
          );
          "mentions"?: Array<components["schemas"]["SnowflakeType"]>;
          "mentions_role_id"?: Array<components["schemas"]["SnowflakeType"]>;
          "replied_to_user_id"?: Array<components["schemas"]["SnowflakeType"]>;
          "replied_to_message_id"?: Array<components["schemas"]["SnowflakeType"]>;
          "mention_everyone"?: boolean;
          "min_id"?: components["schemas"]["SnowflakeType"];
          "max_id"?: components["schemas"]["SnowflakeType"];
          "limit"?: number;
          "offset"?: number;
          "has"?: Array<components["schemas"]["HasOption"]>;
          "link_hostname"?: Array<string>;
          "embed_provider"?: Array<string>;
          "embed_type"?: (
            []
            | [components["schemas"]["SearchableEmbedType"]]
            | [components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"]]
            | [components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"]]
            | [components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"]]
            | [components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"], components["schemas"]["SearchableEmbedType"]]
          );
          "attachment_extension"?: Array<string>;
          "attachment_filename"?: Array<string>;
          "pinned"?: boolean;
          "include_nsfw"?: boolean;
          "channel_id"?: Array<components["schemas"]["SnowflakeType"]>;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for guild_search
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildSearchResponse"];
          };
        };
        /**
         * 202 response for guild_search
         */
        202: __Type100;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/new-member-welcome": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/new-member-welcome"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_new_member_welcome
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildHomeSettingsResponse"];
          };
        };
        /**
         * 204 response for get_guild_new_member_welcome
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/onboarding": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/onboarding"]["parameters"];
      responses: {
        /**
         * 200 response for get_guilds_onboarding
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["UserGuildOnboardingResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    put: {
      parameters: paths["/guilds/{guild_id}/onboarding"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["UpdateGuildOnboardingRequest"];
        };
      };
      responses: {
        /**
         * 200 response for put_guilds_onboarding
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildOnboardingResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/permissions/member/{user_id}": {
    parameters: {
      path: {
        /**
         * The ID of the guild
         */
        "guild_id": components["schemas"]["SnowflakeType"];
        /**
         * The ID of the member
         */
        "user_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Returns the fully cascaded guild-level permissions for a member, applying all of their roles including @everyone's
     */
    get: {
      parameters: paths["/guilds/{guild_id}/permissions/member/{user_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_member_permissions
         */
        200: __Type98;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/permissions/role/{role_id}": {
    parameters: {
      path: {
        /**
         * The ID of the guild
         */
        "guild_id": components["schemas"]["SnowflakeType"];
        /**
         * The ID of the role
         */
        "role_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Returns the permissions a role grants at the guild level, combining the role's own permissions with @everyone's.
     */
    get: {
      parameters: paths["/guilds/{guild_id}/permissions/role/{role_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_role_permissions
         */
        200: __Type98;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/preview": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/preview"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_preview
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildPreviewResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/prune": {
    parameters: __Type22;
    get: {
      parameters: {
        path: __Type21;
        query?: {
          "days"?: number;
          "include_roles"?: (string | Array<(null | components["schemas"]["SnowflakeType"])>);
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for preview_prune_guild
         */
        200: __Type96;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/guilds/{guild_id}/prune"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["PruneGuildRequest"];
        };
      };
      responses: {
        /**
         * 200 response for prune_guild
         */
        200: __Type96;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/regions": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/regions"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_voice_regions
         */
        200: __Type18;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/requests": {
    parameters: __Type22;
    /**
     * List join requests for guild, optionally filtered by application status
     */
    get: {
      parameters: {
        path: __Type21;
        query?: {
          /**
           * Filter by application status. Defaults to SUBMITTED if omitted
           */
          "status"?: never;
          /**
           * Maximum number of join requests to return
           */
          "limit"?: number;
          "before"?: components["schemas"]["SnowflakeType"];
          "after"?: components["schemas"]["SnowflakeType"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_guild_join_requests
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildJoinRequestsListResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/requests/{request_id}": {
    parameters: {
      path: {
        "guild_id": components["schemas"]["SnowflakeType"];
        "request_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Approve or reject guild join request
     */
    patch: {
      parameters: paths["/guilds/{guild_id}/requests/{request_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            /**
             * Whether to approve or reject the join request
             */
            "action"?: never;
            /**
             * Reason for rejection. Only used when action is REJECTED
             */
            "rejection_reason"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for action_guild_join_request
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["GuildJoinRequestResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/roles": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/roles"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_roles
         */
        200: __Type94;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/guilds/{guild_id}/roles"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["CreateRoleRequest"];
        };
      };
      responses: {
        /**
         * 200 response for create_guild_role
         */
        200: __Type92;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/roles"]["parameters"];
      requestBody: {
        content: {
          "application/json": Array<components["schemas"]["UpdateRolePositionsRequest"]>;
        };
      };
      responses: {
        /**
         * 200 response for bulk_update_guild_roles
         */
        200: __Type94;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/roles/member-counts": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/roles/member-counts"]["parameters"];
      responses: {
        /**
         * 200 response for guild_role_member_counts
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": Record<string, number>;
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/roles/{role_id}": {
    parameters: {
      path: {
        "guild_id": components["schemas"]["SnowflakeType"];
        "role_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/guilds/{guild_id}/roles/{role_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_role
         */
        200: __Type92;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/roles/{role_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_role
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/roles/{role_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["UpdateRoleRequestPartial"];
        };
      };
      responses: {
        /**
         * 200 response for update_guild_role
         */
        200: __Type92;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/scheduled-events": {
    parameters: __Type22;
    get: {
      parameters: {
        path: __Type21;
        query?: __Type90;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_guild_scheduled_events
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<(components["schemas"]["ExternalScheduledEventResponse"] | components["schemas"]["StageScheduledEventResponse"] | components["schemas"]["VoiceScheduledEventResponse"])> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/guilds/{guild_id}/scheduled-events"]["parameters"];
      requestBody: {
        content: {
          "application/json": (components["schemas"]["ExternalScheduledEventCreateRequest"] | components["schemas"]["StageScheduledEventCreateRequest"] | components["schemas"]["VoiceScheduledEventCreateRequest"]);
        };
      };
      responses: {
        /**
         * 200 response for create_guild_scheduled_event
         */
        200: __Type89;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}": {
    parameters: __Type85;
    get: {
      parameters: {
        path: __Type84;
        query?: __Type90;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_guild_scheduled_event
         */
        200: __Type89;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_scheduled_event
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": (components["schemas"]["ExternalScheduledEventPatchRequestPartial"] | components["schemas"]["StageScheduledEventPatchRequestPartial"] | components["schemas"]["VoiceScheduledEventPatchRequestPartial"]);
        };
      };
      responses: {
        /**
         * 200 response for update_guild_scheduled_event
         */
        200: __Type89;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/exceptions": {
    parameters: __Type83;
    /**
     * Create an exception to a recurring guild scheduled event
     */
    post: {
      parameters: paths["/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/exceptions"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["GuildScheduledEventExceptionCreateRequest"];
        };
      };
      responses: {
        /**
         * 200 response for create_guild_scheduled_event_exception
         */
        200: __Type87;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/exceptions/{exception_id}": {
    parameters: {
      path: {
        /**
         * The ID of the guild
         */
        "guild_id": components["schemas"]["SnowflakeType"];
        /**
         * The ID of the scheduled event
         */
        "guild_scheduled_event_id": components["schemas"]["SnowflakeType"];
        /**
         * The ID of the event exception
         */
        "exception_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Delete an exception to a recurring guild scheduled event
     */
    delete: {
      parameters: paths["/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/exceptions/{exception_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_scheduled_event_exception
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    /**
     * Modify an exception to a recurring guild scheduled event
     */
    patch: {
      parameters: paths["/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/exceptions/{exception_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["GuildScheduledEventExceptionPatchRequestPartial"];
        };
      };
      responses: {
        /**
         * 200 response for update_guild_scheduled_event_exception
         */
        200: __Type87;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/users": {
    parameters: __Type85;
    get: {
      parameters: {
        path: __Type84;
        query?: __Type80;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_guild_scheduled_event_users
         */
        200: __Type79;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/users/counts": {
    parameters: __Type83;
    /**
     * Get the count of users subscribed to a guild scheduled event
     */
    get: {
      parameters: {
        path: __Type82;
        query?: {
          /**
           * List of scheduled event exception ids to get user counts for
           */
          "guild_scheduled_event_exception_ids"?: (
            []
            | [components["schemas"]["SnowflakeType"]]
            | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
            | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
            | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
            | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
            | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
            | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
            | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
            | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
            | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
          );
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for count_guild_scheduled_event_users
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["ScheduledEventUserCountResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/scheduled-events/{guild_scheduled_event_id}/{guild_scheduled_event_exception_id}/users": {
    parameters: {
      path: __Type81;
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Get a list of users subscribed to a guild scheduled event exception
     */
    get: {
      parameters: {
        path: __Type81;
        query?: __Type80;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_guild_scheduled_event_exception_users
         */
        200: __Type79;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/soundboard-sounds": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/soundboard-sounds"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_soundboard_sounds
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["ListGuildSoundboardSoundsResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/guilds/{guild_id}/soundboard-sounds"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["SoundboardCreateRequest"];
        };
      };
      responses: {
        /**
         * 201 response for create_guild_soundboard_sound
         */
        201: __Type77;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/soundboard-sounds/{sound_id}": {
    parameters: {
      path: {
        "guild_id": components["schemas"]["SnowflakeType"];
        "sound_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/guilds/{guild_id}/soundboard-sounds/{sound_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_soundboard_sound
         */
        200: __Type77;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/soundboard-sounds/{sound_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_soundboard_sound
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/soundboard-sounds/{sound_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["SoundboardPatchRequestPartial"];
        };
      };
      responses: {
        /**
         * 200 response for update_guild_soundboard_sound
         */
        200: __Type77;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/stickers": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/stickers"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_stickers
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": Array<components["schemas"]["GuildStickerResponse"]>;
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/guilds/{guild_id}/stickers"]["parameters"];
      requestBody: {
        content: {
          "multipart/form-data": {
            "name": string;
            "tags": string;
            "description"?: (string | null);
            "file": string;
          };
        };
      };
      responses: {
        /**
         * 201 response for create_guild_sticker
         */
        201: __Type75;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/stickers/{sticker_id}": {
    parameters: {
      path: {
        "guild_id": components["schemas"]["SnowflakeType"];
        "sticker_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/guilds/{guild_id}/stickers/{sticker_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_sticker
         */
        200: __Type75;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/stickers/{sticker_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_guild_sticker
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/stickers/{sticker_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name"?: string;
            "tags"?: string;
            "description"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for update_guild_sticker
         */
        200: __Type75;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/templates": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/templates"]["parameters"];
      responses: {
        /**
         * 200 response for list_guild_templates
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<components["schemas"]["GuildTemplateResponse"]> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/guilds/{guild_id}/templates"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name": string;
            "description"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for create_guild_template
         */
        200: __Type73;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/templates/{code}": {
    parameters: {
      path: {
        "guild_id": components["schemas"]["SnowflakeType"];
        "code": string;
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    put: {
      parameters: paths["/guilds/{guild_id}/templates/{code}"]["parameters"];
      responses: {
        /**
         * 200 response for sync_guild_template
         */
        200: __Type73;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/guilds/{guild_id}/templates/{code}"]["parameters"];
      responses: {
        /**
         * 200 response for delete_guild_template
         */
        200: __Type73;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/templates/{code}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name"?: string;
            "description"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for update_guild_template
         */
        200: __Type73;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/threads/active": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/threads/active"]["parameters"];
      responses: {
        /**
         * 200 response for get_active_guild_threads
         */
        200: __Type71;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/vanity-url": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/vanity-url"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_vanity_url
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["VanityURLResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/voice-states/@me": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/voice-states/@me"]["parameters"];
      responses: {
        /**
         * 200 response for get_self_voice_state
         */
        200: __Type67;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/voice-states/@me"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["UpdateSelfVoiceStateRequestPartial"];
        };
      };
      responses: {
        /**
         * 204 response for update_self_voice_state
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/voice-states/{user_id}": {
    parameters: __Type69;
    get: {
      parameters: paths["/guilds/{guild_id}/voice-states/{user_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_voice_state
         */
        200: __Type67;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/voice-states/{user_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["UpdateVoiceStateRequestPartial"];
        };
      };
      responses: {
        /**
         * 204 response for update_voice_state
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/webhooks": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/webhooks"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_webhooks
         */
        200: __Type65;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/welcome-screen": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/welcome-screen"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_welcome_screen
         */
        200: __Type63;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/welcome-screen"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["WelcomeScreenPatchRequestPartial"];
        };
      };
      responses: {
        /**
         * 200 response for update_guild_welcome_screen
         */
        200: __Type63;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/widget": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/widget"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_widget_settings
         */
        200: __Type61;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/guilds/{guild_id}/widget"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
            "enabled"?: (boolean | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for update_guild_widget_settings
         */
        200: __Type61;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/widget.json": {
    parameters: __Type22;
    get: {
      parameters: paths["/guilds/{guild_id}/widget.json"]["parameters"];
      responses: {
        /**
         * 200 response for get_guild_widget
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["WidgetResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/guilds/{guild_id}/widget.png": {
    parameters: __Type22;
    get: {
      parameters: {
        path: __Type21;
        query?: {
          "style"?: components["schemas"]["WidgetImageStyles"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_guild_widget_png
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "image/png": string;
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/interactions/{interaction_id}/{interaction_token}/callback": {
    parameters: {
      path: __Type59;
      query?: never;
      header?: never;
      cookie?: never;
    };
    post: {
      parameters: {
        path: __Type59;
        query?: {
          "with_response"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": (
            components["schemas"]["ApplicationCommandAutocompleteCallbackRequest"]
            | components["schemas"]["CreateMessageInteractionCallbackRequest"]
            | components["schemas"]["LaunchActivityInteractionCallbackRequest"]
            | components["schemas"]["ModalInteractionCallbackRequest"]
            | components["schemas"]["PongInteractionCallbackRequest"]
            | components["schemas"]["SocialLayerSKUPurchaseEligibilityInteractionCallbackRequest"]
            | components["schemas"]["UpdateMessageInteractionCallbackRequest"]
          );
          "application/x-www-form-urlencoded": (
            components["schemas"]["ApplicationCommandAutocompleteCallbackRequest"]
            | components["schemas"]["CreateMessageInteractionCallbackRequest"]
            | components["schemas"]["LaunchActivityInteractionCallbackRequest"]
            | components["schemas"]["ModalInteractionCallbackRequest"]
            | components["schemas"]["PongInteractionCallbackRequest"]
            | components["schemas"]["SocialLayerSKUPurchaseEligibilityInteractionCallbackRequest"]
            | components["schemas"]["UpdateMessageInteractionCallbackRequest"]
          );
          "multipart/form-data": (
            components["schemas"]["ApplicationCommandAutocompleteCallbackRequest"]
            | components["schemas"]["CreateMessageInteractionCallbackRequest"]
            | components["schemas"]["LaunchActivityInteractionCallbackRequest"]
            | components["schemas"]["ModalInteractionCallbackRequest"]
            | components["schemas"]["PongInteractionCallbackRequest"]
            | components["schemas"]["SocialLayerSKUPurchaseEligibilityInteractionCallbackRequest"]
            | components["schemas"]["UpdateMessageInteractionCallbackRequest"]
          );
        };
      };
      responses: {
        /**
         * 200 response for create_interaction_response
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["InteractionCallbackResponse"];
          };
        };
        /**
         * 204 response for create_interaction_response
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/invites/{code}": {
    parameters: __Type56;
    get: {
      parameters: {
        path: {
          "code": string;
        };
        query?: {
          "with_counts"?: boolean;
          "guild_scheduled_event_id"?: components["schemas"]["SnowflakeType"];
          "target_channel_id"?: components["schemas"]["SnowflakeType"];
          "target_message_id"?: components["schemas"]["SnowflakeType"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for invite_resolve
         */
        200: __Type58;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/invites/{code}"]["parameters"];
      responses: {
        /**
         * 200 response for invite_revoke
         */
        200: __Type58;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/invites/{code}/target-users": {
    parameters: __Type56;
    /**
     * Get the target users for an invite.
     */
    get: {
      parameters: paths["/invites/{code}/target-users"]["parameters"];
      responses: {
        /**
         * 200 response for get_invite_target_users
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "text/csv": string;
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    /**
     * Update the target users for an existing invite.
     */
    put: {
      parameters: paths["/invites/{code}/target-users"]["parameters"];
      requestBody: {
        content: {
          "multipart/form-data": {
            "target_users_file": string;
          };
        };
      };
      responses: {
        /**
         * 204 response for update_invite_target_users
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/invites/{code}/target-users/bulk-add": {
    parameters: __Type56;
    /**
     * Add multiple target users to an existing invite.
     */
    post: {
      parameters: paths["/invites/{code}/target-users/bulk-add"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            /**
             * The IDs of the users to target.
             */
            "user_ids": [components["schemas"]["SnowflakeType"], ...Array<components["schemas"]["SnowflakeType"]>];
          };
        };
      };
      responses: {
        /**
         * 204 response for bulk_add_invite_target_users
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/invites/{code}/target-users/bulk-delete": {
    parameters: __Type56;
    /**
     * Remove multiple target users from an existing invite.
     */
    post: {
      parameters: paths["/invites/{code}/target-users/bulk-delete"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            /**
             * The IDs of the users to stop targeting.
             */
            "user_ids": [components["schemas"]["SnowflakeType"], ...Array<components["schemas"]["SnowflakeType"]>];
          };
        };
      };
      responses: {
        /**
         * 204 response for bulk_remove_invite_target_users
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/invites/{code}/target-users/job-status": {
    parameters: __Type56;
    /**
     * Get the target users job status for an invite.
     */
    get: {
      parameters: paths["/invites/{code}/target-users/job-status"]["parameters"];
      responses: {
        /**
         * 200 response for get_invite_target_users_job_status
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["TargetUsersJobStatusResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/invites/{code}/target-users/{user_id}": {
    parameters: __EmptyParameters;
    /**
     * Add a target user to an existing invite.
     */
    put: {
      parameters: {
        path: {
          "code": string;
          /**
           * The ID of the user to target
           */
          "user_id": components["schemas"]["SnowflakeType"];
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 204 response for add_invite_target_user
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    /**
     * Remove a target user from an existing invite.
     */
    delete: {
      parameters: {
        path: {
          "code": string;
          /**
           * The ID of the user to stop targeting
           */
          "user_id": components["schemas"]["SnowflakeType"];
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 204 response for remove_invite_target_user
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies": {
    parameters: __EmptyParameters;
    put: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            "idle_timeout_seconds"?: (number | null);
            "lobby_metadata"?: (Record<string, string> | null);
            "member_metadata"?: (Record<string, string> | null);
            "secret": string;
            "flags"?: (null | 1);
            "name"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for create_or_join_lobby
         */
        200: __Type55;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            "idle_timeout_seconds"?: (number | null);
            "members"?: (Array<components["schemas"]["LobbyMemberRequest"]> | null);
            "metadata"?: (Record<string, string> | null);
            "flags"?: (null | 1);
            "override_event_webhooks_url"?: (string | null);
            "name"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 201 response for create_lobby
         */
        201: __Type55;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies/{lobby_id}": {
    parameters: __Type49;
    get: {
      parameters: paths["/lobbies/{lobby_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_lobby
         */
        200: __Type55;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    /**
     * Deletes the specified lobby if it exists. It is safe to call even if the lobby is already deleted.
     */
    delete: {
      parameters: paths["/lobbies/{lobby_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_lobby
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/lobbies/{lobby_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "idle_timeout_seconds"?: (number | null);
            "metadata"?: (Record<string, string> | null);
            "members"?: (Array<components["schemas"]["LobbyMemberRequest"]> | null);
            "flags"?: (null | 1);
            "override_event_webhooks_url"?: (string | null);
            "name"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for edit_lobby
         */
        200: __Type55;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies/{lobby_id}/channel-linking": {
    parameters: __Type49;
    patch: {
      parameters: paths["/lobbies/{lobby_id}/channel-linking"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
          };
        };
      };
      responses: {
        /**
         * 200 response for edit_lobby_channel_link
         */
        200: __Type55;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies/{lobby_id}/members/@me": {
    parameters: __Type49;
    delete: {
      parameters: paths["/lobbies/{lobby_id}/members/@me"]["parameters"];
      responses: {
        /**
         * 204 response for leave_lobby
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies/{lobby_id}/members/@me/invites": {
    parameters: __Type49;
    post: {
      parameters: paths["/lobbies/{lobby_id}/members/@me/invites"]["parameters"];
      responses: {
        /**
         * 200 response for create_linked_lobby_guild_invite_for_self
         */
        200: __Type51;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies/{lobby_id}/members/bulk": {
    parameters: __Type49;
    post: {
      parameters: paths["/lobbies/{lobby_id}/members/bulk"]["parameters"];
      requestBody: {
        content: {
          "application/json": ([components["schemas"]["BulkLobbyMemberRequest"], ...Array<components["schemas"]["BulkLobbyMemberRequest"]>] | null);
        };
      };
      responses: {
        /**
         * 200 response for bulk_update_lobby_members
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<components["schemas"]["LobbyMemberResponse"]> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies/{lobby_id}/members/{user_id}": {
    parameters: __Type53;
    put: {
      parameters: paths["/lobbies/{lobby_id}/members/{user_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "metadata"?: (Record<string, string> | null);
            "flags"?: (null | 1);
            "additional_name"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for add_lobby_member
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["LobbyMemberResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/lobbies/{lobby_id}/members/{user_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_lobby_member
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies/{lobby_id}/members/{user_id}/invites": {
    parameters: __Type53;
    post: {
      parameters: paths["/lobbies/{lobby_id}/members/{user_id}/invites"]["parameters"];
      responses: {
        /**
         * 200 response for create_linked_lobby_guild_invite_for_user
         */
        200: __Type51;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies/{lobby_id}/messages": {
    parameters: __Type49;
    get: {
      parameters: {
        path: __Type48;
        query?: {
          "limit"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_lobby_messages
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<components["schemas"]["LobbyMessageResponse"]> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: paths["/lobbies/{lobby_id}/messages"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["SDKMessageRequest"];
          "application/x-www-form-urlencoded": components["schemas"]["SDKMessageRequest"];
          "multipart/form-data": components["schemas"]["SDKMessageRequest"];
        };
      };
      responses: {
        /**
         * 201 response for create_lobby_message
         */
        201: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["LobbyMessageResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/lobbies/{lobby_id}/messages/{message_id}/moderation-metadata": {
    parameters: {
      path: {
        /**
         * The ID of the lobby the message is in
         */
        "lobby_id": components["schemas"]["SnowflakeType"];
        /**
         * The ID of the message to update
         */
        "message_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Update the external moderation metadata for a lobby message.
     */
    put: {
      parameters: paths["/lobbies/{lobby_id}/messages/{message_id}/moderation-metadata"]["parameters"];
      requestBody: __Type45;
      responses: {
        /**
         * 204 response for update_lobby_message_external_moderation_metadata
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/oauth2/@me": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for get_my_oauth2_authorization
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["OAuth2GetAuthorizationResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/oauth2/applications/@me": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for get_my_oauth2_application
         */
        200: __Type47;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/oauth2/keys": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for get_public_keys
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["OAuth2GetKeys"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/oauth2/userinfo": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for get_openid_connect_userinfo
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["OAuth2GetOpenIDConnectUserInfoResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/partner-sdk/dms/{user_id_1}/{user_id_2}/messages/{message_id}/moderation-metadata": {
    parameters: {
      path: {
        /**
         * The ID of the first user in the DM
         */
        "user_id_1": components["schemas"]["SnowflakeType"];
        /**
         * The ID of the second user in the DM
         */
        "user_id_2": components["schemas"]["SnowflakeType"];
        /**
         * The ID of the message to update
         */
        "message_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Update the external moderation metadata for a user message (DM).
     */
    put: {
      parameters: paths["/partner-sdk/dms/{user_id_1}/{user_id_2}/messages/{message_id}/moderation-metadata"]["parameters"];
      requestBody: __Type45;
      responses: {
        /**
         * 204 response for update_user_message_external_moderation_metadata
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/partner-sdk/provisional-accounts/unmerge": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type43;
      responses: {
        /**
         * 204 response for partner_sdk_unmerge_provisional_account
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/partner-sdk/provisional-accounts/unmerge/bot": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            "external_user_id": string;
          };
        };
      };
      responses: {
        /**
         * 204 response for bot_partner_sdk_unmerge_provisional_account
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/partner-sdk/token": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: __Type43;
      responses: {
        /**
         * 200 response for partner_sdk_token
         */
        200: __Type40;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/partner-sdk/token/bot": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            "provisional_user_id"?: (null | components["schemas"]["SnowflakeType"]);
            "external_user_id": string;
            "preferred_global_name"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for bot_partner_sdk_token
         */
        200: __Type40;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/skus/{sku_id}/subscriptions": {
    parameters: {
      path: __Type38;
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Returns all subscriptions containing the SKU, filtered by user.
     */
    get: {
      parameters: {
        path: __Type38;
        query?: {
          /**
           * List subscriptions before this ID
           */
          "before"?: components["schemas"]["SnowflakeType"];
          /**
           * List subscriptions after this ID
           */
          "after"?: components["schemas"]["SnowflakeType"];
          /**
           * Number of results to return (1-100)
           */
          "limit"?: number;
          /**
           * User ID for which to return subscriptions. Required except for OAuth queries.
           */
          "user_id"?: components["schemas"]["SnowflakeType"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_sku_subscriptions
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": Array<components["schemas"]["SubscriptionResponse"]>;
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/skus/{sku_id}/subscriptions/{subscription_id}": {
    parameters: {
      path: __Type37;
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Get a subscription by its ID.
     */
    get: {
      parameters: {
        path: __Type37;
        query?: {
          /**
           * User ID for which to return the subscription. Required except for OAuth queries.
           */
          "user_id"?: components["schemas"]["SnowflakeType"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_sku_subscription
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["SubscriptionResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/soundboard-default-sounds": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for get_soundboard_default_sounds
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": Array<components["schemas"]["SoundboardSoundResponse"]>;
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/stage-instances": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            "topic": string;
            "channel_id": components["schemas"]["SnowflakeType"];
            "privacy_level"?: (null | components["schemas"]["StageInstancesPrivacyLevels"]);
            "guild_scheduled_event_id"?: (null | components["schemas"]["SnowflakeType"]);
            "send_start_notification"?: (boolean | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for create_stage_instance
         */
        200: __Type34;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/stage-instances/{channel_id}": {
    parameters: __Type36;
    get: {
      parameters: paths["/stage-instances/{channel_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_stage_instance
         */
        200: __Type34;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/stage-instances/{channel_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_stage_instance
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/stage-instances/{channel_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "topic"?: string;
            "privacy_level"?: components["schemas"]["StageInstancesPrivacyLevels"];
          };
        };
      };
      responses: {
        /**
         * 200 response for update_stage_instance
         */
        200: __Type34;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/sticker-packs": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for list_sticker_packs
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["StickerPackCollectionResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/sticker-packs/{pack_id}": {
    parameters: {
      path: {
        "pack_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/sticker-packs/{pack_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_sticker_pack
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["StickerPackResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/stickers/{sticker_id}": {
    parameters: {
      path: {
        "sticker_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/stickers/{sticker_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_sticker
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (components["schemas"]["GuildStickerResponse"] | components["schemas"]["StandardStickerResponse"]);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/users/@me": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for get_my_user
         */
        200: __Type32;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": components["schemas"]["BotAccountPatchRequest"];
        };
      };
      responses: {
        /**
         * 200 response for update_my_user
         */
        200: __Type32;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/users/@me/applications/{application_id}/entitlements": {
    parameters: __Type28;
    get: {
      parameters: {
        path: __Type27;
        query?: {
          "sku_ids"?: (string | Array<(null | components["schemas"]["SnowflakeType"])>);
          "exclude_consumed"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for get_current_user_application_entitlements
         */
        200: __Type30;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/users/@me/applications/{application_id}/role-connection": {
    parameters: __Type28;
    get: {
      parameters: paths["/users/@me/applications/{application_id}/role-connection"]["parameters"];
      responses: {
        /**
         * 200 response for get_application_user_role_connection
         */
        200: __Type26;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    put: {
      parameters: paths["/users/@me/applications/{application_id}/role-connection"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["UpdateApplicationUserRoleConnectionRequest"];
        };
      };
      responses: {
        /**
         * 200 response for update_application_user_role_connection
         */
        200: __Type26;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/users/@me/applications/{application_id}/role-connection"]["parameters"];
      responses: {
        /**
         * 204 response for delete_application_user_role_connection
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/users/@me/channels": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": components["schemas"]["CreatePrivateChannelRequest"];
        };
      };
      responses: {
        /**
         * 200 response for create_dm
         */
        200: __Type24;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/users/@me/connections": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for list_my_connections
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<components["schemas"]["ConnectedAccountResponse"]> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/users/@me/guilds": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: {
          "before"?: components["schemas"]["SnowflakeType"];
          "after"?: components["schemas"]["SnowflakeType"];
          "limit"?: number;
          /**
           * Return the guilds contained within the specified shard. Required for applications that are sharded. Valid values are 0 to session_start_limit.max_concurrency - 1. Not the same as Gateway shard ids.
           */
          "shard"?: number;
          "with_counts"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 response for list_my_guilds
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (Array<components["schemas"]["MyGuildResponse"]> | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/users/@me/guilds/{guild_id}": {
    parameters: __Type22;
    delete: {
      parameters: paths["/users/@me/guilds/{guild_id}"]["parameters"];
      responses: {
        /**
         * 204 response for leave_guild
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/users/@me/guilds/{guild_id}/member": {
    parameters: __Type22;
    get: {
      parameters: paths["/users/@me/guilds/{guild_id}/member"]["parameters"];
      responses: {
        /**
         * 200 response for get_my_guild_member
         */
        200: __Type20;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/users/{user_id}": {
    parameters: {
      path: {
        "user_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/users/{user_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_user
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": components["schemas"]["UserResponse"];
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/voice/regions": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * 200 response for list_voice_regions
         */
        200: __Type18;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/webhooks/{webhook_id}": {
    parameters: {
      path: {
        "webhook_id": components["schemas"]["SnowflakeType"];
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/webhooks/{webhook_id}"]["parameters"];
      responses: {
        /**
         * 200 response for get_webhook
         */
        200: __Type16;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/webhooks/{webhook_id}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_webhook
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/webhooks/{webhook_id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name"?: string;
            "avatar"?: (string | null);
            "channel_id"?: (null | components["schemas"]["SnowflakeType"]);
          };
        };
      };
      responses: {
        /**
         * 200 response for update_webhook
         */
        200: __Type16;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/webhooks/{webhook_id}/{webhook_token}": {
    parameters: __Type3;
    get: {
      parameters: paths["/webhooks/{webhook_id}/{webhook_token}"]["parameters"];
      responses: {
        /**
         * 200 response for get_webhook_by_token
         */
        200: __Type16;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    post: {
      parameters: {
        path: __Type1;
        query?: {
          "wait"?: boolean;
          "thread_id"?: components["schemas"]["SnowflakeType"];
          "with_components"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": (components["schemas"]["IncomingWebhookRequestPartial"] | components["schemas"]["IncomingWebhookUpdateRequestPartial"]);
          "application/x-www-form-urlencoded": (components["schemas"]["IncomingWebhookRequestPartial"] | components["schemas"]["IncomingWebhookUpdateRequestPartial"]);
          "multipart/form-data": (components["schemas"]["IncomingWebhookRequestPartial"] | components["schemas"]["IncomingWebhookUpdateRequestPartial"]);
        };
      };
      responses: {
        /**
         * 200 response for execute_webhook
         */
        200: __Type5;
        /**
         * 204 response for execute_webhook
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: paths["/webhooks/{webhook_id}/{webhook_token}"]["parameters"];
      responses: {
        /**
         * 204 response for delete_webhook_by_token
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: paths["/webhooks/{webhook_id}/{webhook_token}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "name"?: string;
            "avatar"?: (string | null);
          };
        };
      };
      responses: {
        /**
         * 200 response for update_webhook_by_token
         */
        200: __Type16;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/webhooks/{webhook_id}/{webhook_token}/github": {
    parameters: __Type3;
    post: {
      parameters: __Type2;
      requestBody: {
        content: {
          "application/json": components["schemas"]["GithubWebhook"];
        };
      };
      responses: {
        /**
         * 204 response for execute_github_compatible_webhook
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/webhooks/{webhook_id}/{webhook_token}/messages/@original": {
    parameters: __Type3;
    get: {
      parameters: __Type14;
      responses: {
        /**
         * 200 response for get_original_webhook_message
         */
        200: __Type5;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: __Type14;
      responses: {
        /**
         * 204 response for delete_original_webhook_message
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: {
        path: __Type1;
        query?: __Type9;
        header?: never;
        cookie?: never;
      };
      requestBody: __Type8;
      responses: {
        /**
         * 200 response for update_original_webhook_message
         */
        200: __Type5;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/webhooks/{webhook_id}/{webhook_token}/messages/{message_id}": {
    parameters: {
      path: __Type10;
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: __Type13;
      responses: {
        /**
         * 200 response for get_webhook_message
         */
        200: __Type5;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    delete: {
      parameters: __Type13;
      responses: {
        /**
         * 204 response for delete_webhook_message
         */
        204: __Type11;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
    patch: {
      parameters: {
        path: __Type10;
        query?: __Type9;
        header?: never;
        cookie?: never;
      };
      requestBody: __Type8;
      responses: {
        /**
         * 200 response for update_webhook_message
         */
        200: __Type5;
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
  "/webhooks/{webhook_id}/{webhook_token}/slack": {
    parameters: __Type3;
    post: {
      parameters: __Type2;
      requestBody: {
        content: {
          "application/json": components["schemas"]["SlackWebhook"];
          "application/x-www-form-urlencoded": components["schemas"]["SlackWebhook"];
          "multipart/form-data": components["schemas"]["SlackWebhook"];
        };
      };
      responses: {
        /**
         * 200 response for execute_slack_compatible_webhook
         */
        200: {
          headers: {
            [name: string]: unknown;
            /**
             * The maximum number of requests that can be made in the current ratelimit window
             */
            "X-RateLimit-Limit"?: number;
            /**
             * The number of requests remaining in the current ratelimit window
             */
            "X-RateLimit-Remaining"?: number;
            /**
             * A unix timestamp in seconds at which the current ratelimit window resets
             */
            "X-RateLimit-Reset"?: number;
            /**
             * The duration in seconds until the current ratelimit window resets
             */
            "X-RateLimit-Reset-After"?: number;
            /**
             * The bucket that the request belongs to
             */
            "X-RateLimit-Bucket"?: string;
          };
          content: {
            "application/json": (string | null);
          };
        };
        429: components["responses"]["ClientRatelimitedResponse"];
        "4XX": components["responses"]["ClientErrorResponse"];
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
type __ArrayItem0 = (
  components["schemas"]["ButtonComponentForMessageRequest"]
  | components["schemas"]["ChannelSelectComponentForMessageRequest"]
  | components["schemas"]["MentionableSelectComponentForMessageRequest"]
  | components["schemas"]["RoleSelectComponentForMessageRequest"]
  | components["schemas"]["StringSelectComponentForMessageRequest"]
  | components["schemas"]["UserSelectComponentForMessageRequest"]
);
type __ArrayItem1 = (
  components["schemas"]["ActionRowComponentForMessageRequest"]
  | components["schemas"]["FileComponentForMessageRequest"]
  | components["schemas"]["MediaGalleryComponentForMessageRequest"]
  | components["schemas"]["SectionComponentForMessageRequest"]
  | components["schemas"]["SeparatorComponentForMessageRequest"]
  | components["schemas"]["TextDisplayComponentForMessageRequest"]
);
type __ArrayItem2 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
type __ArrayItem3 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
type __ArrayItem4 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
type __ArrayItem5 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
type __ArrayItem6 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
type __ArrayItem7 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
type __ArrayItem8 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
type __ArrayItem9 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
type __ArrayItem10 = (components["schemas"]["ActionRowComponentForModalRequest"] | components["schemas"]["LabelComponentForModalRequest"] | components["schemas"]["TextDisplayComponentForModalRequest"]);
type __ArrayItem11 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
type __ArrayItem12 = (
  components["schemas"]["BlockMessageAction"]
  | components["schemas"]["FlagToChannelAction"]
  | components["schemas"]["QuarantineUserAction"]
  | components["schemas"]["UserCommunicationDisabledAction"]
);
interface __Container13 {
  [key: string]: components["schemas"]["ErrorDetails"];
}
declare const __nonEmptyObject: unique symbol;
type NonEmptyObject<T extends object> = keyof T extends never ? never : T & { readonly [__nonEmptyObject]: never };
type __Type0 = {
  "wait"?: boolean;
  "thread_id"?: components["schemas"]["SnowflakeType"];
};
type __Type1 = {
  "webhook_id": components["schemas"]["SnowflakeType"];
  "webhook_token": string;
};
type __Type2 = {
  path: __Type1;
  query?: __Type0;
  header?: never;
  cookie?: never;
};
type __Type3 = {
  path: __Type1;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type4 = {
  "application/json": components["schemas"]["MessageResponse"];
};
type __Type5 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type4;
};
type __Type6 = {
  "files[0]"?: string;
  "files[1]"?: string;
  "files[2]"?: string;
  "files[3]"?: string;
  "files[4]"?: string;
  "files[5]"?: string;
  "files[6]"?: string;
  "files[7]"?: string;
  "files[8]"?: string;
  "files[9]"?: string;
};
type __Type7 = {
  "application/json": components["schemas"]["IncomingWebhookUpdateRequestPartial"];
  "application/x-www-form-urlencoded": components["schemas"]["IncomingWebhookUpdateRequestPartial"];
  "multipart/form-data": (components["schemas"]["IncomingWebhookUpdateRequestPartial"]) & (__Type6);
};
type __Type8 = {
  content: __Type7;
};
type __Type9 = {
  "thread_id"?: components["schemas"]["SnowflakeType"];
  "with_components"?: boolean;
};
type __Type10 = {
  "webhook_id": components["schemas"]["SnowflakeType"];
  "webhook_token": string;
  "message_id": components["schemas"]["SnowflakeType"];
};
type __Type11 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content?: never;
};
type __Type12 = {
  "thread_id"?: components["schemas"]["SnowflakeType"];
};
type __Type13 = {
  path: __Type10;
  query?: __Type12;
  header?: never;
  cookie?: never;
};
type __Type14 = {
  path: __Type1;
  query?: __Type12;
  header?: never;
  cookie?: never;
};
type __Type15 = {
  "application/json": (components["schemas"]["ApplicationIncomingWebhookResponse"] | components["schemas"]["ChannelFollowerWebhookResponse"] | components["schemas"]["GuildIncomingWebhookResponse"]);
};
type __Type16 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type15;
};
type __Type17 = {
  "application/json": (Array<components["schemas"]["VoiceRegionResponse"]> | null);
};
type __Type18 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type17;
};
type __Type19 = {
  "application/json": components["schemas"]["PrivateGuildMemberResponse"];
};
type __Type20 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type19;
};
type __Type21 = {
  "guild_id": components["schemas"]["SnowflakeType"];
};
type __Type22 = {
  path: __Type21;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type23 = {
  "application/json": (components["schemas"]["PrivateChannelResponse"] | components["schemas"]["PrivateGroupChannelResponse"]);
};
type __Type24 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type23;
};
type __Type25 = {
  "application/json": components["schemas"]["ApplicationUserRoleConnectionResponse"];
};
type __Type26 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type25;
};
type __Type27 = {
  "application_id": components["schemas"]["SnowflakeType"];
};
type __Type28 = {
  path: __Type27;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type29 = {
  "application/json": Array<components["schemas"]["EntitlementResponse"]>;
};
type __Type30 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type29;
};
type __Type31 = {
  "application/json": components["schemas"]["UserPIIResponse"];
};
type __Type32 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type31;
};
type __Type33 = {
  "application/json": components["schemas"]["StageInstanceResponse"];
};
type __Type34 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type33;
};
type __Type35 = {
  "channel_id": components["schemas"]["SnowflakeType"];
};
type __Type36 = {
  path: __Type35;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type37 = {
  /**
   * ID of SKU
   */
  "sku_id": components["schemas"]["SnowflakeType"];
  /**
   * ID of the subscription
   */
  "subscription_id": components["schemas"]["SnowflakeType"];
};
type __Type38 = {
  /**
   * ID of SKU
   */
  "sku_id": components["schemas"]["SnowflakeType"];
};
type __Type39 = {
  "application/json": components["schemas"]["ProvisionalTokenResponse"];
};
type __Type40 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type39;
};
type __Type41 = {
  "client_id": components["schemas"]["SnowflakeType"];
  "client_secret"?: (string | null);
  "external_auth_token": string;
  "external_auth_type": components["schemas"]["ApplicationIdentityProviderAuthType"];
};
type __Type42 = {
  "application/json": __Type41;
};
type __Type43 = {
  content: __Type42;
};
type __Type44 = {
  "application/json": Record<string, string>;
  "application/x-www-form-urlencoded": Record<string, string>;
  "multipart/form-data": Record<string, string>;
};
type __Type45 = {
  content: __Type44;
};
type __Type46 = {
  "application/json": components["schemas"]["PrivateApplicationResponse"];
};
type __Type47 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type46;
};
type __Type48 = {
  "lobby_id": components["schemas"]["SnowflakeType"];
};
type __Type49 = {
  path: __Type48;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type50 = {
  "application/json": components["schemas"]["LobbyGuildInviteResponse"];
};
type __Type51 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type50;
};
type __Type52 = {
  "lobby_id": components["schemas"]["SnowflakeType"];
  "user_id": components["schemas"]["SnowflakeType"];
};
type __Type53 = {
  path: __Type52;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type54 = {
  "application/json": components["schemas"]["LobbyResponse"];
};
type __Type55 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type54;
};
type __Type56 = {
  path: {
    "code": string;
  };
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type57 = {
  "application/json": (components["schemas"]["FriendInviteResponse"] | components["schemas"]["GroupDMInviteResponse"] | components["schemas"]["GuildInviteResponse"]);
};
type __Type58 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type57;
};
type __Type59 = {
  "interaction_id": components["schemas"]["SnowflakeType"];
  "interaction_token": string;
};
type __Type60 = {
  "application/json": components["schemas"]["WidgetSettingsResponse"];
};
type __Type61 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type60;
};
type __Type62 = {
  "application/json": components["schemas"]["GuildWelcomeScreenResponse"];
};
type __Type63 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type62;
};
type __Type64 = {
  "application/json": (Array<(components["schemas"]["ApplicationIncomingWebhookResponse"] | components["schemas"]["ChannelFollowerWebhookResponse"] | components["schemas"]["GuildIncomingWebhookResponse"])> | null);
};
type __Type65 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type64;
};
type __Type66 = {
  "application/json": components["schemas"]["VoiceStateResponse"];
};
type __Type67 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type66;
};
type __Type68 = {
  "guild_id": components["schemas"]["SnowflakeType"];
  "user_id": components["schemas"]["SnowflakeType"];
};
type __Type69 = {
  path: __Type68;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type70 = {
  "application/json": components["schemas"]["ThreadsResponse"];
};
type __Type71 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type70;
};
type __Type72 = {
  "application/json": components["schemas"]["GuildTemplateResponse"];
};
type __Type73 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type72;
};
type __Type74 = {
  "application/json": components["schemas"]["GuildStickerResponse"];
};
type __Type75 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type74;
};
type __Type76 = {
  "application/json": components["schemas"]["SoundboardSoundResponse"];
};
type __Type77 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type76;
};
type __Type78 = {
  "application/json": (Array<components["schemas"]["ScheduledEventUserResponse"]> | null);
};
type __Type79 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type78;
};
type __Type80 = {
  /**
   * Include guild member data if it exists
   */
  "with_member"?: boolean;
  /**
   * Number of users to return (up to maximum 100)
   */
  "limit"?: number;
  /**
   * Consider only users before given user id
   */
  "before"?: components["schemas"]["SnowflakeType"];
  /**
   * Consider only users after given user id
   */
  "after"?: components["schemas"]["SnowflakeType"];
};
type __Type81 = {
  /**
   * The ID of the guild
   */
  "guild_id": components["schemas"]["SnowflakeType"];
  /**
   * The ID of the scheduled event
   */
  "guild_scheduled_event_id": components["schemas"]["SnowflakeType"];
  /**
   * The ID of the event exception
   */
  "guild_scheduled_event_exception_id": components["schemas"]["SnowflakeType"];
};
type __Type82 = {
  /**
   * The ID of the guild
   */
  "guild_id": components["schemas"]["SnowflakeType"];
  /**
   * The ID of the scheduled event
   */
  "guild_scheduled_event_id": components["schemas"]["SnowflakeType"];
};
type __Type83 = {
  path: __Type82;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type84 = {
  "guild_id": components["schemas"]["SnowflakeType"];
  "guild_scheduled_event_id": components["schemas"]["SnowflakeType"];
};
type __Type85 = {
  path: __Type84;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type86 = {
  "application/json": components["schemas"]["GuildScheduledEventExceptionResponse"];
};
type __Type87 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type86;
};
type __Type88 = {
  "application/json": (components["schemas"]["ExternalScheduledEventResponse"] | components["schemas"]["StageScheduledEventResponse"] | components["schemas"]["VoiceScheduledEventResponse"]);
};
type __Type89 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type88;
};
type __Type90 = {
  "with_user_count"?: boolean;
};
type __Type91 = {
  "application/json": components["schemas"]["GuildRoleResponse"];
};
type __Type92 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type91;
};
type __Type93 = {
  "application/json": Array<components["schemas"]["GuildRoleResponse"]>;
};
type __Type94 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type93;
};
type __Type95 = {
  "application/json": components["schemas"]["GuildPruneResponse"];
};
type __Type96 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type95;
};
type __Type97 = {
  "application/json": components["schemas"]["PermissionsResponse"];
};
type __Type98 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type97;
};
type __Type99 = {
  "application/json": components["schemas"]["SearchIndexNotReadyResponse"];
};
type __Type100 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type99;
};
type __Type101 = {
  "application/json": components["schemas"]["GuildMemberResponse"];
};
type __Type102 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type101;
};
type __Type103 = {
  "application/json": Array<components["schemas"]["GuildMemberResponse"]>;
};
type __Type104 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type103;
};
type __Type105 = {
  "application/json": (Array<(
    components["schemas"]["FriendInviteResponse"]
    | components["schemas"]["GroupDMInviteResponse"]
    | components["schemas"]["GuildInviteResponse"]
    | null
  )> | null);
};
type __Type106 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type105;
};
type __Type107 = {
  "application/json": components["schemas"]["EmojiResponse"];
};
type __Type108 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type107;
};
type __Type109 = {
  "application/json": (
    components["schemas"]["DefaultKeywordRuleResponse"]
    | components["schemas"]["KeywordRuleResponse"]
    | components["schemas"]["MLSpamRuleResponse"]
    | components["schemas"]["MentionSpamRuleResponse"]
    | components["schemas"]["UserProfileRuleResponse"]
  );
};
type __Type110 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type109;
};
type __Type111 = {
  "before"?: string;
  "limit"?: number;
};
type __Type112 = {
  path: __Type35;
  query?: __Type111;
  header?: never;
  cookie?: never;
};
type __Type113 = {
  "channel_id": components["schemas"]["SnowflakeType"];
  "user_id": components["schemas"]["SnowflakeType"];
};
type __Type114 = {
  path: __Type113;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type115 = {
  "channel_id": components["schemas"]["SnowflakeType"];
  "message_id": components["schemas"]["SnowflakeType"];
};
type __Type116 = {
  path: __Type115;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type117 = {
  "channel_id": components["schemas"]["SnowflakeType"];
  "message_id": components["schemas"]["SnowflakeType"];
  /**
   * The ID of the answer
   */
  "answer_id": number;
};
type __Type118 = {
  "application/json": (Array<components["schemas"]["MessageResponse"]> | null);
};
type __Type119 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type118;
};
type __Type120 = {
  /**
   * The ID of the channel
   */
  "channel_id": components["schemas"]["SnowflakeType"];
  /**
   * The ID of the role
   */
  "role_id": components["schemas"]["SnowflakeType"];
};
type __Type121 = {
  /**
   * The ID of the channel
   */
  "channel_id": components["schemas"]["SnowflakeType"];
  /**
   * The ID of the member
   */
  "user_id": components["schemas"]["SnowflakeType"];
};
type __Type122 = {
  "channel_id": components["schemas"]["SnowflakeType"];
  "message_id": components["schemas"]["SnowflakeType"];
  "emoji_name": string;
};
type __Type123 = {
  path: __Type122;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type124 = {
  "application/json": (
    components["schemas"]["GuildChannelResponse"]
    | components["schemas"]["PrivateChannelResponse"]
    | components["schemas"]["PrivateGroupChannelResponse"]
    | components["schemas"]["ThreadResponse"]
  );
};
type __Type125 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type124;
};
type __Type126 = {
  "application/json": (Array<components["schemas"]["ApplicationRoleConnectionsMetadataItemResponse"]> | null);
};
type __Type127 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type126;
};
type __Type128 = {
  "application/json": components["schemas"]["CommandPermissionsResponse"];
};
type __Type129 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type128;
};
type __Type130 = {
  "application_id": components["schemas"]["SnowflakeType"];
  "guild_id": components["schemas"]["SnowflakeType"];
  "command_id": components["schemas"]["SnowflakeType"];
};
type __Type131 = {
  path: __Type130;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type132 = {
  "application/json": components["schemas"]["ApplicationCommandResponse"];
};
type __Type133 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type132;
};
type __Type134 = {
  "application/json": components["schemas"]["ApplicationCommandPatchRequestPartial"];
};
type __Type135 = {
  content: __Type134;
};
type __Type136 = {
  "application_id": components["schemas"]["SnowflakeType"];
  "guild_id": components["schemas"]["SnowflakeType"];
};
type __Type137 = {
  path: __Type136;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type138 = {
  "application/json": components["schemas"]["ApplicationCommandCreateRequest"];
};
type __Type139 = {
  content: __Type138;
};
type __Type140 = {
  "application/json": (Array<components["schemas"]["ApplicationCommandResponse"]> | null);
};
type __Type141 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type140;
};
type __Type142 = {
  "application/json": (Array<components["schemas"]["ApplicationCommandUpdateRequest"]> | null);
};
type __Type143 = {
  content: __Type142;
};
type __Type144 = {
  "with_localizations"?: boolean;
};
type __Type145 = {
  "application_id": components["schemas"]["SnowflakeType"];
  "entitlement_id": components["schemas"]["SnowflakeType"];
};
type __Type146 = {
  path: __Type145;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type147 = {
  "application/json": components["schemas"]["EntitlementResponse"];
};
type __Type148 = {
  headers: {
    [name: string]: unknown;
    /**
     * The maximum number of requests that can be made in the current ratelimit window
     */
    "X-RateLimit-Limit"?: number;
    /**
     * The number of requests remaining in the current ratelimit window
     */
    "X-RateLimit-Remaining"?: number;
    /**
     * A unix timestamp in seconds at which the current ratelimit window resets
     */
    "X-RateLimit-Reset"?: number;
    /**
     * The duration in seconds until the current ratelimit window resets
     */
    "X-RateLimit-Reset-After"?: number;
    /**
     * The bucket that the request belongs to
     */
    "X-RateLimit-Bucket"?: string;
  };
  content: __Type147;
};
type __Type149 = {
  "application/json": components["schemas"]["ApplicationFormPartial"];
};
type __Type150 = {
  content: __Type149;
};
type __Type151 = {
  "type": "user";
  "id": components["schemas"]["SnowflakeType"];
};
type __Type152 = {
  "type": 5;
  "id"?: (number | null);
  "custom_id": string;
  "placeholder"?: (string | null);
  "min_values"?: (number | null);
  "max_values"?: (number | null);
  "disabled"?: (boolean | null);
  "required"?: (boolean | null);
  "default_values"?: (Array<components["schemas"]["UserSelectDefaultValue"]> | null);
};
type __Type153 = {
  "keyword_filter": Array<string>;
  "regex_patterns": Array<string>;
  "allow_list": Array<string>;
};
type __Type154 = {
  "keyword_filter"?: (Array<string> | null);
  "regex_patterns"?: ((
    []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string]
  ) | null);
  "allow_list"?: (Array<string> | null);
};
type __Type155 = {
  "guild_id": components["schemas"]["SnowflakeType"];
  "prompts": Array<components["schemas"]["OnboardingPromptResponse"]>;
  "default_channel_ids": Array<components["schemas"]["SnowflakeType"]>;
  "enabled": boolean;
  "mode": components["schemas"]["GuildOnboardingMode"];
};
type __Type156 = {
  "name"?: (string | null);
  "permissions"?: (number | null);
  "color"?: (number | null);
  "colors"?: (null | components["schemas"]["RoleColors"]);
  "hoist"?: (boolean | null);
  "mentionable"?: (boolean | null);
  "icon"?: (string | null);
  "unicode_emoji"?: (string | null);
};
type __Type157 = {
  "id": components["schemas"]["SnowflakeType"];
  "type": 10 | 11 | 12;
  "last_message_id"?: (null | components["schemas"]["SnowflakeType"]);
  "flags": number;
  "last_pin_timestamp"?: (string | null);
  "guild_id": components["schemas"]["SnowflakeType"];
  "name": string;
  "parent_id"?: (null | components["schemas"]["SnowflakeType"]);
  "rate_limit_per_user"?: number;
  "bitrate"?: number;
  "user_limit"?: number;
  "rtc_region"?: (string | null);
  "video_quality_mode"?: components["schemas"]["VideoQualityModes"];
  "permissions"?: string;
  "owner_id": components["schemas"]["SnowflakeType"];
  "thread_metadata": components["schemas"]["ThreadMetadataResponse"];
  "message_count": number;
  "member_count": number;
  "total_message_sent": number;
  "applied_tags"?: Array<components["schemas"]["SnowflakeType"]>;
  "member"?: components["schemas"]["ThreadMemberResponse"];
};
type __Type158 = {
  "type": 10;
  "id"?: (number | null);
  "content": string;
};
type __Type159 = {
  "type": 3;
  "id"?: (number | null);
  "custom_id": string;
  "placeholder"?: (string | null);
  "min_values"?: (number | null);
  "max_values"?: (number | null);
  "disabled"?: (boolean | null);
  "required"?: (boolean | null);
  "options": [components["schemas"]["StringSelectOptionForRequest"], ...Array<components["schemas"]["StringSelectOptionForRequest"]>];
};
type __Type160 = {
  "content"?: (string | null);
  "embeds"?: ((
    []
    | [components["schemas"]["RichEmbed"]]
    | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
    | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
    | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
    | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
    | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
    | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
    | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
    | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
    | [components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"], components["schemas"]["RichEmbed"]]
  ) | null);
  "allowed_mentions"?: (null | components["schemas"]["MessageAllowedMentionsRequest"]);
  "sticker_ids"?: ((
    []
    | [components["schemas"]["SnowflakeType"]]
    | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
    | [components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"], components["schemas"]["SnowflakeType"]]
  ) | null);
  "components"?: (Array<(
    components["schemas"]["ActionRowComponentForMessageRequest"]
    | components["schemas"]["ContainerComponentForMessageRequest"]
    | components["schemas"]["FileComponentForMessageRequest"]
    | components["schemas"]["MediaGalleryComponentForMessageRequest"]
    | components["schemas"]["SectionComponentForMessageRequest"]
    | components["schemas"]["SeparatorComponentForMessageRequest"]
    | components["schemas"]["TextDisplayComponentForMessageRequest"]
  )> | null);
  "flags"?: (number | null);
  "attachments"?: ((
    []
    | [components["schemas"]["MessageAttachmentRequest"]]
    | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
    | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
    | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
    | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
    | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
    | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
    | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
    | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
    | [components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"], components["schemas"]["MessageAttachmentRequest"]]
  ) | null);
  "poll"?: (null | components["schemas"]["PollCreateRequest"]);
  "shared_client_theme"?: (null | components["schemas"]["CustomClientThemeShareRequest"]);
  "message_reference"?: (null | components["schemas"]["MessageReferenceRequest"]);
  "nonce"?: (number | string | null);
  "enforce_nonce"?: (boolean | null);
  "tts"?: (boolean | null);
};
type __Type161 = {
  "type": "role";
  "id": components["schemas"]["SnowflakeType"];
};
type __Type162 = {
  "type": 6;
  "id"?: (number | null);
  "custom_id": string;
  "placeholder"?: (string | null);
  "min_values"?: (number | null);
  "max_values"?: (number | null);
  "disabled"?: (boolean | null);
  "required"?: (boolean | null);
  "default_values"?: (Array<components["schemas"]["RoleSelectDefaultValue"]> | null);
};
type __Type163 = {
  "url"?: (string | null);
  "width"?: (number | null);
  "height"?: (number | null);
  "placeholder"?: (string | null);
  "placeholder_version"?: (number | null);
  "is_animated"?: (boolean | null);
  "description"?: (string | null);
};
type __Type164 = {
  "label": string;
  "value": string;
  "description"?: (string | null);
  "default"?: (boolean | null);
};
type __Type165 = {
  /**
   * The ID of the custom emoji
   */
  "id"?: (null | components["schemas"]["SnowflakeType"]);
  /**
   * The name of the emoji, or the unicode emoji character
   */
  "name"?: (string | null);
  /**
   * Whether the emoji is animated
   */
  "animated"?: (boolean | null);
};
type __Type166 = {
  "url"?: string;
  "proxy_url"?: string;
  "width"?: components["schemas"]["UInt32Type"];
  "height"?: components["schemas"]["UInt32Type"];
  "content_type"?: string;
  "placeholder"?: string;
  "placeholder_version"?: components["schemas"]["UInt32Type"];
  "description"?: string;
  "flags"?: components["schemas"]["UInt32Type"];
};
type __Type167 = {
  "id": components["schemas"]["SnowflakeType"];
  "filename": string;
  "size": number;
  "url": string;
  "proxy_url": string;
  "width"?: number;
  "height"?: number;
  "duration_secs"?: number;
  "waveform"?: string;
  "description"?: string;
  "content_type"?: string;
  "ephemeral"?: boolean;
  "flags"?: number;
  "placeholder"?: string;
  "placeholder_version"?: number;
  "title"?: (string | null);
  "application"?: components["schemas"]["ApplicationResponse"];
  "clip_created_at"?: string;
  "clip_participants"?: Array<components["schemas"]["UserResponse"]>;
};
type __Type168 = {
  "type": 7;
  "id"?: (number | null);
  "custom_id": string;
  "placeholder"?: (string | null);
  "min_values"?: (number | null);
  "max_values"?: (number | null);
  "disabled"?: (boolean | null);
  "required"?: (boolean | null);
  "default_values"?: (Array<(components["schemas"]["RoleSelectDefaultValue"] | components["schemas"]["UserSelectDefaultValue"])> | null);
};
type __Type169 = {
  "id": components["schemas"]["SnowflakeType"];
  "name": string;
  "icon": (string | null);
  "description": string;
  "type": (null | components["schemas"]["ApplicationTypes"]);
  "cover_image"?: string;
  "primary_sku_id"?: components["schemas"]["SnowflakeType"];
  "flags": number;
  "flags_new": string;
  "bot"?: components["schemas"]["UserResponse"];
  "slug"?: string;
  "conjure_project_id"?: components["schemas"]["SnowflakeType"];
  "vibegrations_project_id"?: components["schemas"]["SnowflakeType"];
  "guild_id"?: components["schemas"]["SnowflakeType"];
  "rpc_origins"?: Array<string>;
  "bot_public"?: boolean;
  "bot_require_code_grant"?: boolean;
  "terms_of_service_url"?: string;
  "privacy_policy_url"?: string;
  "custom_install_url"?: string;
  "install_params"?: components["schemas"]["ApplicationOAuth2InstallParamsResponse"];
  "integration_types_config"?: Record<string, components["schemas"]["ApplicationIntegrationTypeConfigurationResponse"]>;
  "verify_key": string;
  "max_participants"?: (number | null);
  "tags"?: Array<string>;
};
type __Type170 = {
  "id": components["schemas"]["SnowflakeType"];
  "name": string;
  "icon": (string | null);
  "description": string;
  "type": (null | components["schemas"]["ApplicationTypes"]);
  "cover_image"?: string;
  "primary_sku_id"?: components["schemas"]["SnowflakeType"];
  "flags": number;
  "flags_new": string;
  "bot"?: components["schemas"]["UserResponse"];
};
type __Type171 = {
  "primary_color": number;
  "secondary_color": (number | null);
  "tertiary_color": (number | null);
};
type __Type172 = {
  "id": components["schemas"]["SnowflakeType"];
  "type": components["schemas"]["ApplicationCommandPermissionType"];
  "permission": boolean;
};
type __Type173 = {
  "type": "channel";
  "id": components["schemas"]["SnowflakeType"];
};
type __Type174 = {
  "type": 8;
  "id"?: (number | null);
  "custom_id": string;
  "placeholder"?: (string | null);
  "min_values"?: (number | null);
  "max_values"?: (number | null);
  "disabled"?: (boolean | null);
  "required"?: (boolean | null);
  "default_values"?: (Array<components["schemas"]["ChannelSelectDefaultValue"]> | null);
  "channel_types"?: (Array<components["schemas"]["ChannelTypes"]> | null);
};
