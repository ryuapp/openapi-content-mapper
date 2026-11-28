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
    "JWKS.ed25519.PublicKey": {
      "kid": string;
      "alg": string;
      "use": string;
      "kty": "OKP";
      "crv": "Ed25519";
      "x": string;
      "x5c"?: Array<string>;
      "x5t"?: string;
      "x5t#S256"?: string;
      "x5u"?: string;
    };
    "JWKS.ecdsa.PublicKey": {
      "kid": string;
      "alg": string;
      "use": string;
      "kty": "EC";
      "crv": string;
      "x": string;
      "y": string;
      "x5c"?: Array<string>;
      "x5t"?: string;
      "x5t#S256"?: string;
      "x5u"?: string;
    };
    "JWKS.rsa.PublicKey": {
      "kid": string;
      "alg": string;
      "use": string;
      "kty": "RSA";
      "n": string;
      "e": string;
      "x5c"?: Array<string>;
      "x5t"?: string;
      "x5t#S256"?: string;
      "x5u"?: string;
    };
    "JWKS.ed25519.PrivateKey": {
      "kid": string;
      "alg": string;
      "use": string;
      "kty": "OKP";
      "crv": "Ed25519";
      "x": string;
      "d": string;
      "x5c"?: Array<string>;
      "x5t"?: string;
      "x5t#S256"?: string;
      "x5u"?: string;
    };
    "JWKS.ecdsa.PrivateKey": {
      "kid": string;
      "alg": string;
      "use": string;
      "kty": "EC";
      "crv": string;
      "x": string;
      "y": string;
      "d": string;
      "x5c"?: Array<string>;
      "x5t"?: string;
      "x5t#S256"?: string;
      "x5u"?: string;
    };
    "JWKS.rsa.PrivateKey": {
      "kid": string;
      "alg": string;
      "use": string;
      "kty": "RSA";
      "n": string;
      "e": string;
      "d": string;
      "p": string;
      "q": string;
      "dp"?: string;
      "dq"?: string;
      "qi"?: string;
      "x5c"?: Array<string>;
      "x5t"?: string;
      "x5t#S256"?: string;
      "x5u"?: string;
      "crv": unknown;
    };
    "JWKS.symmetric.Key": {
      "kid": string;
      "alg": string;
      "use": string;
      "kty": "oct";
      "k": string;
      "x5c"?: Array<string>;
      "x5t"?: string;
      "x5t#S256"?: string;
      "x5u"?: string;
    };
    "JWKS": {
      "keys"?: Array<(
        ((components["schemas"]["JWKS.ed25519.PublicKey"]) & ({ "d"?: null | boolean | number | object }))
        | ((components["schemas"]["JWKS.ecdsa.PublicKey"]) & ({ "d"?: null | boolean | number | object }))
        | ((components["schemas"]["JWKS.rsa.PublicKey"]) & ({ "d"?: null | boolean | number | object } | { "p"?: null | boolean | number | object } | { "q"?: null | boolean | number | object } | { "dp": null | boolean | number | object } | { "dq": null | boolean | number | object } | { "qi": null | boolean | number | object } | { "crv"?: never }))
        | components["schemas"]["JWKS.symmetric.Key"]
      )>;
    };
    "SessionActivityResponse": ({
      "object": string;
      "id": string;
      "device_type"?: string;
      "is_mobile": boolean;
      "browser_name"?: string;
      "browser_version"?: string;
      "ip_address"?: string;
      "city"?: string;
      "country"?: string;
    }) | null;
    "SessionTask": {
      "key": string;
    };
    "Session": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "session";
      "id": string;
      "user_id": string;
      "client_id": string;
      "actor"?: (Record<string, unknown>) | null;
      "status": (
        "active"
        | "revoked"
        | "ended"
        | "expired"
        | "removed"
        | "abandoned"
        | "replaced"
        | "pending"
      );
      "last_active_organization_id"?: (string) | null;
      "last_active_at": number;
      "latest_activity"?: components["schemas"]["SessionActivityResponse"];
      /**
       * Unix timestamp in milliseconds of expiration.
       * 
       */
      "expire_at": number;
      /**
       * Unix timestamp in milliseconds of abandonment.
       * 
       */
      "abandon_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      "tasks"?: (Array<components["schemas"]["SessionTask"]>) | null;
    };
    "Client": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "client";
      /**
       * String representing the identifier of the session.
       * 
       */
      "id": string;
      /**
       * Unix timestamp in milliseconds when this client was revoked.
       */
      "revoked_at"?: (number) | null;
      "session_ids": Array<string>;
      "sessions": Array<components["schemas"]["Session"]>;
      "sign_in_id": (string) | null;
      "sign_up_id": (string) | null;
      /**
       * Last active session_id.
       * 
       */
      "last_active_session_id": (string) | null;
      /**
       * The authentication strategy that was last used to authenticate the user on this client.
       * 
       */
      "last_authentication_strategy": (string) | null;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
    };
    "ClerkError": {
      "message": string;
      "long_message": string;
      "code": string;
      "meta"?: Record<string, unknown>;
    };
    "ClerkErrors": {
      "errors": Array<components["schemas"]["ClerkError"]>;
      "meta"?: Record<string, unknown>;
      "clerk_trace_id"?: string;
    };
    "Session-2": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "session";
      "id": string;
      "user_id": string;
      "client_id": string;
      "actor"?: (Record<string, unknown>) | null;
      "status": "active" | "revoked" | "ended" | "expired" | "removed" | "abandoned" | "replaced";
      "last_active_organization_id"?: (string) | null;
      "last_active_at": number;
      "latest_activity"?: components["schemas"]["SessionActivityResponse"];
      /**
       * Unix timestamp in milliseconds of expiration.
       * 
       */
      "expire_at": number;
      /**
       * Unix timestamp in milliseconds of abandonment.
       * 
       */
      "abandon_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
    };
    "Client-2": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "client";
      /**
       * String representing the identifier of the session.
       * 
       */
      "id": string;
      /**
       * Unix timestamp in milliseconds when this client was revoked.
       */
      "revoked_at"?: (number) | null;
      "session_ids": Array<string>;
      "sessions": Array<components["schemas"]["Session-2"]>;
      "sign_in_id": (string) | null;
      "sign_up_id": (string) | null;
      /**
       * Last active session_id.
       * 
       */
      "last_active_session_id": (string) | null;
      /**
       * The authentication strategy that was last used to authenticate the user on this client.
       * 
       */
      "last_authentication_strategy": (string) | null;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
    };
    "verification_otp": {
      "object"?: "verification_otp";
      "status": "unverified" | "verified" | "failed" | "expired";
      "strategy": "phone_code" | "email_code" | "reset_password_email_code";
      "attempts": (number) | null;
      "expire_at": (number) | null;
      /**
       * The delivery channel of the code (phone codes only).
       */
      "channel"?: (string) | null;
      "verified_at_client"?: (string) | null;
    };
    "verification_admin": {
      "object"?: "verification_admin";
      "status": "verified";
      "strategy": "admin";
      "attempts": (number) | null;
      "expire_at": (number) | null;
      "verified_at_client"?: (string) | null;
    };
    "verification_from_oauth": {
      "object"?: "verification_from_oauth";
      "status": "unverified" | "verified";
      "strategy": string;
      "error"?: (components["schemas"]["ClerkError"]) & (Record<string, unknown> | null);
      "expire_at": (number) | null;
      "attempts": (number) | null;
      "verified_at_client"?: (string) | null;
    };
    "verification_ticket": {
      "object"?: "verification_ticket";
      "status": "unverified" | "verified" | "expired";
      "strategy": "ticket";
      "attempts": (number) | null;
      "expire_at": (number) | null;
      "verified_at_client"?: (string) | null;
    };
    "verification_saml": {
      "object"?: "verification_saml";
      "status": "unverified" | "verified" | "failed" | "expired" | "transferable";
      "strategy": "saml";
      "external_verification_redirect_url"?: (string) | null;
      "error"?: (components["schemas"]["ClerkError"]) & (Record<string, unknown> | null);
      "expire_at"?: (number) | null;
      "attempts": (number) | null;
      "verified_at_client"?: (string) | null;
    };
    "verification_email_link": {
      "object"?: "verification_email_link";
      "status": "unverified" | "verified" | "failed" | "expired";
      "strategy": "email_link";
      "attempts": (number) | null;
      "expire_at": (number) | null;
      "verified_at_client"?: (string) | null;
    };
    "verification_scim": {
      "object"?: "verification_scim";
      "status": "verified";
      "strategy": "scim";
      "attempts": (number) | null;
      "expire_at": (number) | null;
    };
    "IdentificationLink": {
      "type": string;
      "id": string;
    };
    "EmailAddress": {
      "id"?: string;
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "email_address";
      "email_address": string;
      "reserved": boolean;
      "verification": (
        __RequiredOnObjects<components["schemas"]["verification_otp"], "object">
        | __RequiredOnObjects<components["schemas"]["verification_admin"], "object">
        | __RequiredOnObjects<components["schemas"]["verification_from_oauth"], "object">
        | __RequiredOnObjects<components["schemas"]["verification_ticket"], "object">
        | __RequiredOnObjects<components["schemas"]["verification_saml"], "object">
        | __RequiredOnObjects<components["schemas"]["verification_email_link"], "object">
        | __RequiredOnObjects<components["schemas"]["verification_scim"], "object">
      ) & (Record<string, unknown> | null);
      "linked_to": Array<components["schemas"]["IdentificationLink"]>;
      /**
       * Indicates whether this email address domain matches an active enterprise connection.
       * 
       */
      "matches_sso_connection"?: boolean;
      /**
       * Unix timestamp of creation
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of creation
       * 
       */
      "updated_at": number;
    };
    "DeletedObject": {
      "object": string;
      "id"?: string;
      "slug"?: string;
      "deleted": boolean;
      "external_id"?: string;
    };
    "PhoneNumber": {
      "id"?: string;
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "phone_number";
      "phone_number": string;
      "reserved_for_second_factor"?: boolean;
      "default_second_factor"?: boolean;
      "reserved": boolean;
      "verification": (__RequiredOnObjects<components["schemas"]["verification_otp"], "object"> | __RequiredOnObjects<components["schemas"]["verification_admin"], "object">) & (Record<string, unknown> | null);
      "linked_to": Array<components["schemas"]["IdentificationLink"]>;
      "backup_codes"?: (Array<string>) | null;
      /**
       * Unix timestamp of creation
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of creation
       * 
       */
      "updated_at": number;
    };
    "Token": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "token";
      /**
       * String representing the encoded JSON Web Token (JWT) value.
       * 
       */
      "jwt": string;
    };
    "Cookies": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "cookies";
      /**
       * Array of cookie directives.
       */
      "cookies": Array<string>;
    };
    "SessionRefresh": (components["schemas"]["Token"] | components["schemas"]["Cookies"]);
    /**
     * A reverification scoped to a session. Returned so a resource server can validate a reverification id received from its client.
     * 
     */
    "Reverification": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "reverification";
      "id": string;
      "session_id": string;
      "user_id": string;
      /**
       * The level used for the reverification
       */
      "level": "first_factor" | "second_factor" | "multi_factor";
      "status": "needs_first_factor" | "needs_second_factor" | "complete";
      /**
       * Unix timestamp (ms) of the first factor verification, or null if not verified.
       * 
       */
      "first_factor_verified_at": (number) | null;
      /**
       * Unix timestamp (ms) of the second factor verification, or null if not verified.
       * 
       */
      "second_factor_verified_at": (number) | null;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "Template": {
      "id"?: string;
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object"?: "template";
      /**
       * The ID of the instance to which the template belongs
       */
      "instance_id"?: (string) | null;
      /**
       * whether this is a system (default) or user overridden) template
       */
      "resource_type"?: string;
      /**
       * whether this is an email or SMS template
       */
      "template_type"?: string;
      /**
       * user-friendly name of the template
       */
      "name"?: string;
      /**
       * machine-friendly name of the template
       */
      "slug"?: string;
      /**
       * position with the listing of templates
       */
      "position"?: number;
      /**
       * whether this template can be reverted to the corresponding system default
       */
      "can_revert"?: boolean;
      /**
       * whether this template can be deleted
       */
      "can_delete"?: boolean;
      /**
       * whether the body of this template can be edited
       */
      "can_edit_body"?: boolean;
      /**
       * whether this template can be enabled or disabled, true only for notification SMS templates
       */
      "can_toggle"?: boolean;
      /**
       * email subject
       */
      "subject"?: (string) | null;
      /**
       * the editor markup used to generate the body of the template
       */
      "markup"?: string;
      /**
       * the template body before variable interpolation
       */
      "body"?: string;
      /**
       * list of variables that are available for use in the template body
       */
      "available_variables"?: Array<string>;
      /**
       * list of variables that must be contained in the template body
       */
      "required_variables"?: Array<string>;
      "from_email_name"?: string;
      "reply_to_email_name"?: string;
      "delivered_by_clerk"?: boolean;
      "enabled"?: boolean;
      "flagged_as_suspicious"?: boolean;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at"?: number;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at"?: number;
    };
    "verification_web3": {
      "object"?: "verification_web3";
      "status": "unverified" | "verified" | "failed" | "expired";
      "strategy": "web3_metamask_signature" | "web3_base_signature" | "web3_coinbase_wallet_signature" | "web3_okx_wallet_signature" | "web3_solana_signature";
      "nonce"?: (string) | null;
      "message"?: (string) | null;
      "attempts": (number) | null;
      "expire_at": (number) | null;
      "verified_at_client"?: (string) | null;
    };
    "Web3Wallet": {
      "id"?: string;
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "web3_wallet";
      "web3_wallet": string;
      "verification": (__RequiredOnObjects<components["schemas"]["verification_web3"], "object"> | __RequiredOnObjects<components["schemas"]["verification_admin"], "object">) & (Record<string, unknown> | null);
      /**
       * Unix timestamp of creation
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of creation
       * 
       */
      "updated_at": number;
    };
    "verification_passkey": {
      "object"?: "verification_passkey";
      "status": "verified";
      "strategy": "passkey";
      "nonce"?: "nonce";
      "message"?: (string) | null;
      "attempts": (number) | null;
      "expire_at": (number) | null;
      "verified_at_client"?: (string) | null;
    };
    "Passkey": {
      "id"?: string;
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "passkey";
      "name": string;
      /**
       * Unix timestamp of when the passkey was last used.
       * 
       */
      "last_used_at": number;
      "verification": (__RequiredOnObjects<components["schemas"]["verification_passkey"], "object">) & (Record<string, unknown> | null);
    };
    "verification_oauth": {
      "object"?: "verification_oauth";
      "status": "unverified" | "verified" | "failed" | "expired" | "transferable";
      "strategy": string;
      "external_verification_redirect_url"?: string;
      "error"?: (components["schemas"]["ClerkError"]) & (Record<string, unknown> | null);
      "expire_at": number;
      "attempts": (number) | null;
      "verified_at_client"?: (string) | null;
    };
    "verification_google_one_tap": {
      "object"?: "verification_google_one_tap";
      "status": "unverified" | "verified";
      "strategy": "google_one_tap";
      "expire_at": (number) | null;
      "attempts": (number) | null;
      "verified_at_client"?: (string) | null;
      "error"?: (components["schemas"]["ClerkError"]) & (Record<string, unknown> | null);
    };
    "ExternalAccountWithVerification": ({
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "external_account" | "facebook_account" | "google_account";
      "id": string;
      "provider": string;
      "identification_id": string;
      /**
       * The unique ID of the user in the external provider's system
       */
      "provider_user_id": string;
      "approved_scopes": string;
      "email_address": string;
      /**
       * Whether the email was verified by the OAuth provider at creation time. null = unknown (pre-migration data or custom OAuth providers), true = provider confirmed email was verified, false = provider confirmed email was NOT verified
       * 
       */
      "email_address_verified"?: (boolean) | null;
      "first_name": string;
      "last_name": string;
      /**
       * Please use `image_url` instead
       * @deprecated
       */
      "avatar_url"?: string;
      "image_url"?: (string) | null;
      "username"?: (string) | null;
      "phone_number"?: (string) | null;
      "public_metadata": Record<string, unknown>;
      "label"?: (string) | null;
      /**
       * Unix timestamp of creation
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of creation
       * 
       */
      "updated_at": number;
      "verification": (__RequiredOnObjects<components["schemas"]["verification_oauth"], "object"> | __RequiredOnObjects<components["schemas"]["verification_google_one_tap"], "object">) & (Record<string, unknown> | null);
    } & Record<string, unknown>);
    "SAMLAccountConnection": ((Record<"domain", unknown> | unknown[] | string | number | boolean | null) | (Record<"domains", unknown> | unknown[] | string | number | boolean | null)) & ({
      "id": string;
      "name": string;
      /**
       * @deprecated
       */
      "domain"?: string;
      "domains"?: Array<string>;
      "active": boolean;
      "provider": string;
      "sync_user_attributes": boolean;
      "allow_subdomains"?: boolean;
      "allow_idp_initiated"?: boolean;
      "disable_additional_identifications"?: boolean;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    });
    "SAMLAccount": {
      "id": string;
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "saml_account";
      "provider": string;
      "active": boolean;
      "email_address": string;
      "first_name"?: (string) | null;
      "last_name"?: (string) | null;
      "provider_user_id"?: (string) | null;
      /**
       * Unix timestamp of last authentication.
       * 
       */
      "last_authenticated_at"?: (number) | null;
      "public_metadata"?: Record<string, unknown>;
      "verification": (__RequiredOnObjects<components["schemas"]["verification_saml"], "object"> | __RequiredOnObjects<components["schemas"]["verification_ticket"], "object">) & (Record<string, unknown> | null);
      "saml_connection"?: (components["schemas"]["SAMLAccountConnection"]) & (Record<string, unknown> | null);
    };
    "EnterpriseAccountConnection": ((Record<"domain", unknown> | unknown[] | string | number | boolean | null) | (Record<"domains", unknown> | unknown[] | string | number | boolean | null)) & ({
      "id": string;
      "protocol": string;
      "provider": string;
      "name": string;
      "logo_public_url": (string) | null;
      /**
       * @deprecated
       */
      "domain"?: string;
      "domains"?: Array<string>;
      "active": boolean;
      "sync_user_attributes": boolean;
      "allow_subdomains": boolean;
      "allow_idp_initiated": boolean;
      "disable_additional_identifications": boolean;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    });
    "EnterpriseAccount": {
      "id": string;
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "enterprise_account";
      /**
       * The authentication protocol used to sign in.
       * 
       */
      "protocol"?: "oauth" | "saml";
      "provider": string;
      "active": boolean;
      "email_address": string;
      "first_name"?: (string) | null;
      "last_name"?: (string) | null;
      /**
       * The unique ID of the user in the external provider's system
       */
      "provider_user_id"?: (string) | null;
      "enterprise_connection_id"?: (string) | null;
      "public_metadata"?: Record<string, unknown>;
      "verification": (__RequiredOnObjects<components["schemas"]["verification_ticket"], "object"> | __RequiredOnObjects<components["schemas"]["verification_saml"], "object"> | __RequiredOnObjects<components["schemas"]["verification_oauth"], "object">) & (Record<string, unknown> | null);
      "enterprise_connection"?: (components["schemas"]["EnterpriseAccountConnection"]) & (Record<string, unknown> | null);
      /**
       * Unix timestamp of last authentication.
       * 
       */
      "last_authenticated_at"?: (number) | null;
    };
    "Organization": {
      "object": "organization";
      "id": string;
      "name": string;
      "slug": string;
      "image_url"?: string;
      "has_image": boolean;
      "members_count"?: number;
      "missing_member_with_elevated_permissions"?: boolean;
      "pending_invitations_count"?: number;
      "max_allowed_memberships": number;
      "admin_delete_enabled": boolean;
      /**
       * Whether this organization can configure self-serve enterprise SSO.
       * 
       */
      "self_serve_sso_enabled"?: boolean;
      /**
       * Whether this organization can configure self-serve Directory Sync (SCIM).
       * 
       */
      "self_serve_directory_sync_enabled"?: boolean;
      "public_metadata": Record<string, unknown>;
      "private_metadata"?: Record<string, unknown>;
      "created_by"?: string;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
      /**
       * Unix timestamp of last activity.
       * 
       */
      "last_active_at"?: number;
      /**
       * The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) assigned to this organization.
       * 
       */
      "role_set_key"?: (string) | null;
    };
    /**
     * An organization membership with public user data populated
     */
    "OrganizationMembershipPublicUserData": {
      "user_id": string;
      "first_name": (string) | null;
      "last_name": (string) | null;
      /**
       * @deprecated
       */
      "profile_image_url": (string) | null;
      "image_url": string;
      "has_image": boolean;
      "identifier"?: (string) | null;
      "username"?: (string) | null;
      "banned"?: boolean;
      "deprovisioned"?: boolean;
    };
    /**
     * A user's membership in an organization
     */
    "OrganizationMembership": {
      "id": string;
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "organization_membership";
      "role": string;
      "role_name"?: string;
      "permissions": Array<string>;
      /**
       * Metadata saved on the organization membership, accessible from both Frontend and Backend APIs
       */
      "public_metadata": Record<string, unknown>;
      /**
       * Metadata saved on the organization membership, accessible only from the Backend API
       */
      "private_metadata"?: Record<string, unknown>;
      "organization": (components["schemas"]["Organization"]) & (Record<string, unknown>);
      "public_user_data"?: components["schemas"]["OrganizationMembershipPublicUserData"];
      /**
       * Unix timestamp of creation.
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       */
      "updated_at": number;
    };
    /**
     * Metadata describing a user's linkage to a directory. Included in user responses when directory data is requested, and in directory-triggered user webhooks. Its absence does not necessarily mean the user is not managed by a directory.
     * 
     */
    "SCIMUserMetadata": {
      /**
       * The user's resource ID in this directory.
       */
      "id": string;
      "directory_name": string;
      "provider": string;
      "enterprise_connection_id": (string) | null;
      /**
       * Omitted when groups were not loaded; an empty array means no group memberships.
       */
      "groups"?: Array<{
        "id": string;
        "display_name": string;
      }>;
      /**
       * The ID of the directory the user is provisioned from.
       * 
       */
      "directory_id": string;
      /**
       * Whether the directory is currently enabled.
       * 
       */
      "directory_enabled": boolean;
      /**
       * The user's external ID as reported by the directory, if any.
       * 
       */
      "external_id": (string) | null;
    };
    "User": {
      "id": string;
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "user";
      "external_id": (string) | null;
      "primary_email_address_id": (string) | null;
      "primary_phone_number_id": (string) | null;
      "primary_web3_wallet_id": (string) | null;
      "username": (string) | null;
      "first_name": (string) | null;
      "last_name": (string) | null;
      "locale"?: (string) | null;
      "timezone"?: (string) | null;
      /**
       * @deprecated
       */
      "profile_image_url"?: string;
      "image_url"?: string;
      "has_image": boolean;
      "public_metadata": Record<string, unknown>;
      "private_metadata"?: (Record<string, unknown>) | null;
      "unsafe_metadata"?: Record<string, unknown>;
      "email_addresses": Array<components["schemas"]["EmailAddress"]>;
      "phone_numbers": Array<components["schemas"]["PhoneNumber"]>;
      "web3_wallets": Array<components["schemas"]["Web3Wallet"]>;
      "passkeys": Array<components["schemas"]["Passkey"]>;
      "password_enabled": boolean;
      "two_factor_enabled": boolean;
      "totp_enabled": boolean;
      "backup_code_enabled": boolean;
      /**
       * Unix timestamp of when MFA was last enabled for this user. It should be noted that this field is not nullified if MFA is disabled.
       * 
       */
      "mfa_enabled_at": (number) | null;
      /**
       * Unix timestamp of when MFA was last disabled for this user. It should be noted that this field is not nullified if MFA is enabled again.
       * 
       */
      "mfa_disabled_at": (number) | null;
      /**
       * Unix timestamp of when the user's password was last updated.
       * 
       */
      "password_last_updated_at"?: (number) | null;
      "external_accounts": Array<components["schemas"]["ExternalAccountWithVerification"]>;
      "saml_accounts": Array<components["schemas"]["SAMLAccount"]>;
      "enterprise_accounts": Array<components["schemas"]["EnterpriseAccount"]>;
      "organization_memberships"?: Array<components["schemas"]["OrganizationMembership"]>;
      /**
       * Unix timestamp of last sign-in.
       * 
       */
      "last_sign_in_at": (number) | null;
      /**
       * Flag to denote whether user is banned or not.
       * 
       */
      "banned": boolean;
      /**
       * Flag to denote whether user is currently locked, i.e. restricted from signing in or not.
       * 
       */
      "locked": boolean;
      /**
       * Flag to denote whether user has been deprovisioned and is restricted from signing in.
       * 
       */
      "deprovisioned"?: boolean;
      /**
       * The number of seconds remaining until the lockout period expires for a locked user. A null value for a locked user indicates that lockout never expires.
       * 
       */
      "lockout_expires_in_seconds": (number) | null;
      /**
       * The number of verification attempts remaining until the user is locked. Null if account lockout is not enabled. Note: if a user is locked explicitly via the Backend API, they may still have verification attempts remaining.
       * 
       */
      "verification_attempts_remaining": (number) | null;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * If enabled, user can delete themselves via FAPI.
       * 
       */
      "delete_self_enabled": boolean;
      /**
       * If enabled, user can create organizations via FAPI.
       * 
       */
      "create_organization_enabled": boolean;
      /**
       * The maximum number of organizations the user can create. 0 means unlimited.
       * 
       */
      "create_organizations_limit"?: (number) | null;
      /**
       * Unix timestamp of the latest session activity, with day precision.
       * 
       */
      "last_active_at": (number) | null;
      /**
       * Unix timestamp of when the user accepted the legal requirements.
       * 
       */
      "legal_accepted_at": (number) | null;
      /**
       * When set to `true`, the user will bypass Device Trust checks during sign-in.
       */
      "bypass_client_trust": boolean;
      /**
       * All loaded directory links. Omitted when links were not loaded; an empty array means the user has no directory links.
       * 
       */
      "directories"?: Array<components["schemas"]["SCIMUserMetadata"]>;
      /**
       * The most recently updated directory link. Use directories for all links.
       * @deprecated
       */
      "directory"?: (components["schemas"]["SCIMUserMetadata"]);
      /**
       * Alias of directory. Use directories for all links.
       * @deprecated
       */
      "scim"?: (components["schemas"]["SCIMUserMetadata"]);
    };
    /**
     * The hashing algorithm that was used to generate the password digest.
     * 
     * The algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),
     * `pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),
     * [`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),
     * [`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,
     * and `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.
     * 
     * Each of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.
     */
    "PasswordHasher": string;
    "TotalCount": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object": "total_count";
      "total_count": number;
    };
    "CommerceMoneyResponse": {
      /**
       * The amount in cents.
       */
      "amount": number;
      /**
       * The formatted amount as a string (e.g., "$49.99").
       */
      "amount_formatted": string;
      /**
       * The currency code (e.g., "USD").
       */
      "currency": string;
      /**
       * The currency symbol (e.g., "$").
       */
      "currency_symbol": string;
    };
    "CommerceSubscriptionCreditResponse": {
      /**
       * Credit amount.
       */
      "amount"?: (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * Percentage of the billing cycle remaining.
       */
      "cycle_remaining_percent"?: number;
    };
    "CommerceProrationCreditDetailResponse": {
      "amount": components["schemas"]["CommerceMoneyResponse"];
      "cycle_days_remaining": number;
      "cycle_days_total": number;
      "cycle_remaining_percent": number;
    };
    "CommercePayerCreditResponse": {
      "remaining_balance": components["schemas"]["CommerceMoneyResponse"];
      "applied_amount": components["schemas"]["CommerceMoneyResponse"];
    };
    "CommerceCreditsResponse": {
      "proration": (components["schemas"]["CommerceProrationCreditDetailResponse"]);
      "payer": (components["schemas"]["CommercePayerCreditResponse"]);
      "total": components["schemas"]["CommerceMoneyResponse"];
    };
    "FeatureResponse": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "feature";
      /**
       * Unique identifier for the feature.
       */
      "id": string;
      /**
       * The name of the feature.
       */
      "name": string;
      /**
       * The description of the feature.
       */
      "description": (string) | null;
      /**
       * The URL-friendly slug for the feature.
       */
      "slug": string;
      /**
       * The URL of the feature's avatar image.
       */
      "avatar_url": (string) | null;
    };
    "CommercePlanUnitPriceTier": {
      /**
       * Start block (inclusive) for this tier
       */
      "starts_at_block": number;
      /**
       * End block (inclusive) for this tier; null means unlimited
       */
      "ends_after_block"?: (number) | null;
      /**
       * Price charged per block in this tier
       */
      "fee_per_block": components["schemas"]["CommerceMoneyResponse"];
    };
    "CommercePlanUnitPrice": {
      /**
       * Name of the billable unit (for example, seats)
       */
      "name": string;
      /**
       * Number of units included in each pricing block
       */
      "block_size": number;
      /**
       * Tiered pricing configuration for this unit
       */
      "tiers": Array<components["schemas"]["CommercePlanUnitPriceTier"]>;
    };
    "CommercePlan": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_plan";
      /**
       * Unique identifier for the plan.
       */
      "id": string;
      /**
       * The name of the plan.
       */
      "name": string;
      "fee": (components["schemas"]["CommerceMoneyResponse"]);
      "annual_monthly_fee": (components["schemas"]["CommerceMoneyResponse"]);
      "annual_fee": (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * The description of the plan.
       */
      "description": (string) | null;
      /**
       * The ID of the product this plan belongs to.
       * @deprecated
       */
      "product_id": string;
      /**
       * Whether this is the default plan.
       */
      "is_default": boolean;
      /**
       * Whether this is a recurring plan.
       */
      "is_recurring": boolean;
      /**
       * Whether this plan is publicly visible.
       */
      "publicly_visible": boolean;
      /**
       * Whether this plan has a base fee.
       */
      "has_base_fee": boolean;
      /**
       * The payer type this plan is designed for.
       */
      "for_payer_type": string;
      /**
       * The URL-friendly slug for the plan.
       */
      "slug": string;
      /**
       * The URL of the plan's avatar image.
       */
      "avatar_url": (string) | null;
      /**
       * The features included in this plan.
       */
      "features"?: Array<components["schemas"]["FeatureResponse"]>;
      /**
       * Whether free trial is enabled for this plan.
       */
      "free_trial_enabled": boolean;
      /**
       * Number of free trial days for this plan.
       */
      "free_trial_days": (number) | null;
      /**
       * Per-unit pricing tiers for this plan (for example, seats)
       */
      "unit_prices"?: Array<components["schemas"]["CommercePlanUnitPrice"]>;
    };
    "CommercePaymentMethodResponse": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_payment_method";
      /**
       * Unique identifier for the payment method.
       */
      "id": string;
      /**
       * Unique identifier for the payer.
       */
      "payer_id": string;
      /**
       * The payment method type.
       */
      "payment_type": "card" | "link" | "payer-credits";
      /**
       * Whether this is the default payment method for the payer.
       */
      "is_default"?: boolean;
      /**
       * The payment gateway.
       */
      "gateway": string;
      /**
       * External ID in the payment gateway.
       */
      "gateway_external_id": string;
      /**
       * External account ID in the payment gateway.
       */
      "gateway_external_account_id": (string) | null;
      /**
       * Last 4 digits of the card (for card payment methods).
       */
      "last4": (string) | null;
      /**
       * Status of the payment method.
       */
      "status": "active" | "disconnected";
      /**
       * Type of wallet (if applicable).
       */
      "wallet_type"?: (string) | null;
      /**
       * Type of card (if applicable).
       */
      "card_type": (string) | null;
      /**
       * Card expiration year (for card payment methods).
       */
      "expiry_year"?: (number) | null;
      /**
       * Card expiration month (for card payment methods).
       */
      "expiry_month"?: (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the payment method was created.
       */
      "created_at"?: number;
      /**
       * Unix timestamp (in milliseconds) when the payment method was last updated.
       */
      "updated_at"?: number;
      /**
       * Whether this payment method can be removed.
       */
      "is_removable"?: boolean;
    };
    "CommercePerUnitTotalTier": {
      /**
       * Units billed in this tier; null means unlimited.
       */
      "quantity"?: (number) | null;
      /**
       * Price charged per block in this tier.
       */
      "fee_per_block": components["schemas"]["CommerceMoneyResponse"];
      /**
       * Total charge for this tier.
       */
      "total": components["schemas"]["CommerceMoneyResponse"];
    };
    "CommercePerUnitTotal": {
      /**
       * Name of the billable unit (for example, `seats`).
       */
      "name": string;
      /**
       * Number of units included in each pricing block.
       */
      "block_size": number;
      /**
       * Computed totals for each pricing tier.
       */
      "tiers": Array<components["schemas"]["CommercePerUnitTotalTier"]>;
    };
    "CommerceProrationDiscountResponse": {
      "amount": components["schemas"]["CommerceMoneyResponse"];
      "cycle_days_passed": number;
      "cycle_days_total": number;
      "cycle_passed_percent": number;
    };
    "CommerceDiscountsResponse": {
      "proration": (components["schemas"]["CommerceProrationDiscountResponse"]);
      "total": components["schemas"]["CommerceMoneyResponse"];
    };
    "CommerceTotalsResponse": {
      "subtotal": components["schemas"]["CommerceMoneyResponse"];
      "base_fee": components["schemas"]["CommerceMoneyResponse"];
      "tax_total": components["schemas"]["CommerceMoneyResponse"];
      "grand_total": components["schemas"]["CommerceMoneyResponse"];
      "per_unit_totals"?: Array<components["schemas"]["CommercePerUnitTotal"]>;
      "credits"?: (components["schemas"]["CommerceCreditsResponse"]);
      "discounts"?: (components["schemas"]["CommerceDiscountsResponse"]);
    };
    "CommerceSubscriptionItemNextPaymentResponse": {
      /**
       * Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount.
       */
      "amount"?: (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * Unix timestamp (in milliseconds) for the next payment date.
       */
      "date"?: (number) | null;
      /**
       * Per-unit total breakdown (for example, seats) for the next payment.
       */
      "per_unit_totals"?: Array<components["schemas"]["CommercePerUnitTotal"]>;
      /**
       * Breakdown of the recurring amount that will be billed at renewal (base fee + per-unit charges). Tax and credits are not previewed.
       */
      "totals"?: (components["schemas"]["CommerceTotalsResponse"]);
    };
    "CommercePayerResponse": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_payer";
      /**
       * Unique identifier for the payer.
       */
      "id": string;
      /**
       * Unique identifier for the Clerk instance.
       */
      "instance_id": string;
      /**
       * User ID for user-type payers.
       */
      "user_id"?: (string) | null;
      /**
       * First name of the payer.
       */
      "first_name"?: (string) | null;
      /**
       * Last name of the payer.
       */
      "last_name"?: (string) | null;
      /**
       * Email address of the payer.
       */
      "email"?: (string) | null;
      /**
       * Organization ID for org-type payers.
       */
      "organization_id"?: (string) | null;
      /**
       * Organization name for org-type payers.
       */
      "organization_name"?: (string) | null;
      /**
       * URL of the payer's image/avatar.
       */
      "image_url"?: string;
      /**
       * Current credits balance for the payer.
       */
      "credits_balance"?: components["schemas"]["CommerceMoneyResponse"];
      /**
       * Unix timestamp (in milliseconds) when the payer was created.
       */
      "created_at"?: number;
      /**
       * Unix timestamp (in milliseconds) when the payer was last updated.
       */
      "updated_at"?: number;
    };
    "CommercePerUnitTotalTier-2": {
      /**
       * Units billed in this tier; null means unlimited
       */
      "quantity"?: (number) | null;
      /**
       * Price charged per block in this tier
       */
      "fee_per_block": components["schemas"]["CommerceMoneyResponse"];
      /**
       * Total charge for this tier
       */
      "total": components["schemas"]["CommerceMoneyResponse"];
    };
    "CommerceSubscriptionItemSeatsResponse": {
      /**
       * Seat quantity being billed; null means unlimited
       */
      "quantity": (number) | null;
      /**
       * Per-unit cost breakdown by pricing tier
       */
      "tiers"?: Array<components["schemas"]["CommercePerUnitTotalTier-2"]>;
    };
    "CommercePerUnitTotal-2": {
      /**
       * Name of the billable unit (for example, seats)
       */
      "name": string;
      /**
       * Number of units included in each pricing block
       */
      "block_size": number;
      /**
       * Computed totals for each pricing tier
       */
      "tiers": Array<components["schemas"]["CommercePerUnitTotalTier-2"]>;
    };
    "BillingProrationDiscountDetail": {
      /**
       * Credit amount with formatting
       */
      "amount": components["schemas"]["CommerceMoneyResponse"];
      /**
       * Number of days that have passed in the billing cycle
       */
      "cycle_days_passed": number;
      /**
       * Total number of days in the billing cycle
       */
      "cycle_days_total": number;
      /**
       * Percentage of the billing cycle that has passed
       */
      "cycle_passed_percent": number;
    };
    "BillingDiscountsResponse": {
      /**
       * Proration details from passed subscription time
       */
      "proration": (components["schemas"]["BillingProrationDiscountDetail"]) & (Record<string, unknown> | null);
      /**
       * Total discounts applied
       */
      "total": components["schemas"]["CommerceMoneyResponse"];
    };
    "CommerceTotalsResponse-2": {
      "subtotal": components["schemas"]["CommerceMoneyResponse"];
      "base_fee": components["schemas"]["CommerceMoneyResponse"];
      "tax_total": components["schemas"]["CommerceMoneyResponse"];
      "grand_total": components["schemas"]["CommerceMoneyResponse"];
      "per_unit_totals"?: Array<components["schemas"]["CommercePerUnitTotal-2"]>;
      "credits"?: (components["schemas"]["CommerceCreditsResponse"]);
      /**
       * Information about the discounts applied to the payment
       */
      "discounts"?: (components["schemas"]["BillingDiscountsResponse"]) & (Record<string, unknown> | null);
    };
    "CommerceSubscriptionItem": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_subscription_item";
      /**
       * Unique identifier for the subscription item.
       */
      "id": string;
      /**
       * Unique identifier for the Clerk instance.
       */
      "instance_id": string;
      /**
       * Current status of the subscription item.
       */
      "status": (
        "active"
        | "canceled"
        | "expired"
        | "ended"
        | "past_due"
        | "upcoming"
        | "incomplete"
        | "abandoned"
      );
      /**
       * Credit information (only available in PaymentAttempt events).
       */
      "credit"?: components["schemas"]["CommerceSubscriptionCreditResponse"];
      /**
       * Unified credits breakdown for this subscription item.
       */
      "credits"?: (components["schemas"]["CommerceCreditsResponse"]);
      /**
       * Unique identifier for the associated plan.
       */
      "plan_id": (string) | null;
      /**
       * Unique identifier for the associated price
       */
      "price_id"?: string;
      /**
       * The associated plan.
       */
      "plan"?: (components["schemas"]["CommercePlan"]);
      /**
       * The billing period for this subscription item.
       */
      "plan_period": "month" | "annual";
      /**
       * The payment method used for this subscription item.
       */
      "payment_method"?: components["schemas"]["CommercePaymentMethodResponse"];
      /**
       * Total amount paid over the lifetime of this subscription item.
       */
      "lifetime_paid"?: components["schemas"]["CommerceMoneyResponse"];
      /**
       * Information about the next payment.
       */
      "next_payment"?: (components["schemas"]["CommerceSubscriptionItemNextPaymentResponse"]);
      /**
       * Unique identifier for the payer.
       */
      "payer_id": string;
      /**
       * The payer associated with this subscription item.
       */
      "payer"?: components["schemas"]["CommercePayerResponse"];
      /**
       * Whether this subscription item includes a free trial.
       */
      "is_free_trial": boolean;
      /**
       * Unix timestamp (in milliseconds) when the current period started.
       */
      "period_start": number;
      /**
       * Unix timestamp (in milliseconds) when the current period ends.
       */
      "period_end": (number) | null;
      /**
       * The day the subscription item was prorated from. Only available in some responses.
       */
      "proration_date"?: string;
      /**
       * Unix timestamp (in milliseconds) when the subscription item was canceled.
       */
      "canceled_at": (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the subscription item became past due.
       */
      "past_due_at": (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the subscription item ended.
       */
      "ended_at": (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the subscription item was created.
       */
      "created_at"?: number;
      /**
       * Unix timestamp (in milliseconds) when the subscription item was last updated.
       */
      "updated_at"?: number;
      /**
       * Seat quantity for seat-based billing.
       */
      "seats"?: (components["schemas"]["CommerceSubscriptionItemSeatsResponse"]);
      /**
       * Totals for this subscription item.
       */
      "totals"?: (components["schemas"]["CommerceTotalsResponse-2"]);
    };
    "CommerceSubscriptionNextPayment": {
      /**
       * Unix timestamp (milliseconds) of the next payment date.
       */
      "date": number;
      /**
       * The base plan fee for the next payment. Does not include per-unit charges; see `totals.grand_total` for the full amount.
       */
      "amount": components["schemas"]["CommerceMoneyResponse"];
      /**
       * Per-unit total breakdown (for example, seats) for the next payment.
       */
      "per_unit_totals"?: Array<components["schemas"]["CommercePerUnitTotal-2"]>;
      /**
       * Breakdown of the recurring amount that will be billed at renewal (base fee + per-unit charges). Tax and credits are not previewed.
       */
      "totals"?: (components["schemas"]["CommerceTotalsResponse-2"]);
    };
    "CommerceSubscription": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_subscription";
      /**
       * Unique identifier for the commerce subscription.
       */
      "id": string;
      /**
       * The ID of the instance this subscription belongs to.
       */
      "instance_id": string;
      /**
       * The current status of the subscription.
       */
      "status": "active" | "past_due" | "canceled" | "ended" | "abandoned" | "incomplete";
      /**
       * The ID of the payer for this subscription.
       */
      "payer_id": string;
      /**
       * Unix timestamp (milliseconds) of creation.
       */
      "created_at": number;
      /**
       * Unix timestamp (milliseconds) of last update.
       */
      "updated_at": number;
      /**
       * Unix timestamp (milliseconds) when the subscription became active.
       */
      "active_at": (number) | null;
      /**
       * Unix timestamp (milliseconds) when the subscription became past due.
       */
      "past_due_at": (number) | null;
      /**
       * Array of subscription items in this subscription.
       */
      "subscription_items": Array<components["schemas"]["CommerceSubscriptionItem"]>;
      /**
       * Information about the next scheduled payment.
       */
      "next_payment"?: components["schemas"]["CommerceSubscriptionNextPayment"];
      /**
       * Whether the payer is eligible for a free trial.
       */
      "eligible_for_free_trial"?: boolean;
    };
    "CommerceCreditBalanceResponse": {
      /**
       * String representing the object's type. Always "commerce_credit_balance".
       */
      "object": string;
      /**
       * The current credit balance. Null when the payer has never had credits.
       */
      "balance": (components["schemas"]["CommerceMoneyResponse"]);
    };
    "AdjustCreditBalanceRequest": {
      /**
       * The credit amount in cents. Must be greater than zero.
       */
      "amount": number;
      /**
       * Whether to increase or decrease the credit balance.
       */
      "action": "increase" | "decrease";
      /**
       * The currency code (e.g. "USD"). Defaults to USD if not provided.
       */
      "currency"?: string;
      /**
       * A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.
       */
      "idempotency_key": string;
      /**
       * An optional note to attach to the ledger entry.
       */
      "note"?: string;
    };
    "CommerceCreditLedgerResponse": {
      /**
       * String representing the object's type. Always "commerce_credit_ledger".
       */
      "object": string;
      /**
       * Unique identifier for the ledger entry.
       */
      "id": string;
      /**
       * The ID of the payer whose balance was adjusted.
       */
      "payer_id": string;
      /**
       * The credit amount with formatting. Positive for increases, negative for decreases.
       */
      "amount": components["schemas"]["CommerceMoneyResponse"];
      /**
       * The type of source that originated the adjustment (e.g. "grant").
       */
      "source_type": string;
      /**
       * The ID of the source that originated the adjustment.
       */
      "source_id": string;
      /**
       * An optional note attached to the ledger entry.
       */
      "note"?: (string) | null;
      /**
       * Timestamp when the ledger entry was created.
       */
      "created_at": string;
    };
    "OAuthAccessToken": Array<{
      "object": "oauth_access_token";
      /**
       * External account ID
       */
      "external_account_id": string;
      /**
       * The unique ID of the user in the external provider's system
       */
      "provider_user_id": string;
      /**
       * The access token
       */
      "token": string;
      /**
       * Unix timestamp of the access token expiration.
       */
      "expires_at": (number) | null;
      /**
       * The ID of the provider
       */
      "provider": string;
      "public_metadata": Record<string, unknown>;
      "label": (string) | null;
      /**
       * The list of scopes that the token is valid for. Only present for OAuth 2.0 tokens.
       */
      "scopes"?: Array<string>;
      /**
       * The ID token retrieved from the OIDC provider. Only present for OIDC-compliant OAuth 2.0 providers when available.
       */
      "id_token"?: string;
      /**
       * The token secret. Only present for OAuth 1.0 tokens.
       */
      "token_secret"?: string;
    }>;
    "OrganizationMemberships": {
      "data": Array<components["schemas"]["OrganizationMembership"]>;
      /**
       * Total number of organization memberships
       * 
       */
      "total_count": number;
    };
    /**
     * An organization inviter's public user data
     */
    "OrganizationInvitationPublicUserData": ({
      "user_id": string;
      "first_name": (string) | null;
      "last_name": (string) | null;
      "image_url": string;
      "has_image": boolean;
      "identifier": string;
    }) | null;
    "OrganizationInvitationPublicOrganizationData": {
      "id": string;
      "name": string;
      "slug": string;
      "image_url"?: string;
      "has_image": boolean;
    };
    /**
     * An organization invitation with public organization data populated
     */
    "OrganizationInvitationWithPublicOrganizationData": __RequiredOnObjects<(__Type90) & ({
      "public_organization_data"?: components["schemas"]["OrganizationInvitationPublicOrganizationData"];
    }) & (Record<string, unknown>), "object" | "id" | "email_address" | "role" | "role_name" | "public_metadata" | "url" | "expires_at" | "created_at" | "updated_at" | "inviter_id" | "public_inviter_data">;
    "OrganizationInvitationsWithPublicOrganizationData": {
      "data": Array<components["schemas"]["OrganizationInvitationWithPublicOrganizationData"]>;
      /**
       * Total number of organization invitations
       * 
       */
      "total_count": number;
    };
    "TrustedDevice": __Type91;
    "BiometricCredential": __Type91;
    "Invitation": {
      "object": "invitation";
      "id": string;
      "email_address": string;
      "public_metadata": Record<string, unknown>;
      "revoked"?: boolean;
      "status": "pending" | "accepted" | "revoked" | "expired";
      "url"?: string;
      /**
       * Unix timestamp of expiration.
       * 
       */
      "expires_at"?: (number) | null;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "AllowlistIdentifier": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object"?: "allowlist_identifier";
      "id"?: string;
      "invitation_id"?: string;
      /**
       * An email address or a phone number.
       * 
       */
      "identifier"?: string;
      "identifier_type"?: "email_address" | "phone_number" | "web3_wallet";
      "instance_id"?: string;
      /**
       * Unix timestamp of creation
       * 
       */
      "created_at"?: number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at"?: number;
    };
    "BlocklistIdentifier": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       * 
       */
      "object"?: "blocklist_identifier";
      "id"?: string;
      /**
       * An email address, email domain, phone number or web3 wallet.
       * 
       */
      "identifier"?: string;
      "identifier_type"?: "email_address" | "phone_number" | "web3_wallet";
      "instance_id"?: string;
      /**
       * Unix timestamp of creation
       * 
       */
      "created_at"?: number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at"?: number;
    };
    "BlocklistIdentifiers": {
      "data": Array<components["schemas"]["BlocklistIdentifier"]>;
      /**
       * Total number of blocklist identifiers
       * 
       */
      "total_count": number;
    };
    "ActorToken": {
      "object": "actor_token";
      "id": string;
      "status": "pending" | "accepted" | "revoked";
      "user_id": string;
      "actor": Record<string, unknown>;
      "token"?: string;
      "url"?: string;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "CNameTarget": {
      "host": string;
      "value": string;
      /**
       * Denotes whether this CNAME target is required to be set in order for the domain to be considered deployed.
       * 
       */
      "required": boolean;
    };
    "DNSTarget": {
      "host": string;
      "value": string;
      "record_type": "CNAME" | "TXT";
      "automation_disposition"?: "already_satisfied" | "safe_to_create" | "manual_resolution_required";
      /**
       * Denotes whether this DNS target is required to be set in order for the domain to be considered deployed.
       * 
       */
      "required": boolean;
    };
    "Domain": {
      "object": "domain";
      "id": string;
      "name": string;
      "is_satellite": boolean;
      "frontend_api_url": string;
      /**
       * Null for satellite domains.
       * 
       */
      "accounts_portal_url"?: (string) | null;
      "proxy_url"?: (string) | null;
      "development_origin": string;
      /**
       * Legacy CNAME-only DNS targets. Prefer `dns_targets` when present.
       */
      "cname_targets"?: (Array<components["schemas"]["CNameTarget"]>) | null;
      /**
       * The complete typed DNS contract. Consumers should use this field instead of merging it with `cname_targets`.
       * 
       */
      "dns_targets"?: (Array<components["schemas"]["DNSTarget"]>) | null;
    };
    "Domains": {
      "data": Array<components["schemas"]["Domain"]>;
      /**
       * Total number of domains
       * 
       */
      "total_count": number;
    };
    "Instance": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "instance";
      "id": string;
      "environment_type": string;
      "allowed_origins": (Array<string>) | null;
      /**
       * Subdomains of the instance's own domains that may originate requests, when the subdomain allowlist is enabled. Production instances only; always empty on a development instance.
       */
      "allowed_subdomains": Array<string>;
      /**
       * Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only; always false on a development instance.
       */
      "subdomain_allowlist_enabled": boolean;
      /**
       * The ID of the Clerk workspace that owns the instance's application. It is null when the application has no owner.
       */
      "workspace_id": (string) | null;
      /**
       * The maximum number of users the instance can hold. Creating a user fails with a `user_quota_exceeded` error once the instance's total user count, as returned by `GET /v1/users/count` without filters, reaches this value. It is null when the instance has no user limit.
       */
      "max_allowed_users": (number) | null;
    };
    "InstanceRestrictions": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "instance_restrictions";
      "allowlist": boolean;
      "blocklist": boolean;
      "allowlist_blocklist_disabled_on_sign_in": boolean;
      "block_email_subaddresses": boolean;
      "block_disposable_email_domains": boolean;
    };
    "InstanceProtect": {
      "object": "instance_protect";
      /**
       * Whether Protect rules are enforced on this instance. False does not mean the instance is outside Protect — by default it is still evaluated in shadow, where rules are scored and recorded but never block.
       */
      "rules_enabled": boolean;
      /**
       * Whether Device Intelligence is enabled. Managed automatically or by Clerk support.
       */
      readonly "specter_enabled": boolean;
      /**
       * Whether the instance has opted out of the Protect prerequisite checks, asserting its setup already meets the requirements.
       */
      "checks_bypassed": boolean;
      /**
       * Whether the Protect system has verified the instance's prerequisite checks. Protect rules are gated on checks being verified, bypassed or exempt.
       */
      "checks_verified": boolean;
      /**
       * Whether the instance was created into Protect and so was never subject to the prerequisite checks at all.
       */
      "checks_exempt": boolean;
    };
    /**
     * Per-instance SMS communication settings, including the SMS country blocklist.
     */
    "InstanceCommunication": {
      "object": "instance_communication";
      /**
       * ISO 3166-1 alpha-2 country codes that are blocked for SMS delivery on this instance. Codes that aren't recognized are silently dropped.
       */
      "blocked_country_codes": Array<string>;
    };
    "OAuthApplicationSettings": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "oauth_application_settings";
      /**
       * Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).
       */
      "dynamic_oauth_client_registration": boolean;
      /**
       * Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.
       */
      "dynamic_client_allowed_scopes"?: (Array<string>) | null;
      /**
       * Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Contains built-in keys and custom catalog keys. Null means Clerk-provided defaults. `advertised` does not affect eligibility. An empty input array is stored and returned as null.
       * 
       */
      "default_scopes": (Array<string>) | null;
      /**
       * Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).
       */
      "oauth_jwt_access_tokens": boolean;
      /**
       * Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.
       */
      "aud_claim_enabled": boolean;
      /**
       * Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.
       */
      "aud_claim_refresh_backfill_enabled": boolean;
      /**
       * Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.
       */
      "pkce_required": boolean;
      /**
       * Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.
       */
      "client_id_metadata_documents_advertised": boolean;
      /**
       * When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.
       */
      "client_id_metadata_documents_only_allow_pre_registered_clients": boolean;
      /**
       * When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.
       */
      "client_id_metadata_documents_block_implicitly_allowed_clients": boolean;
    };
    "OrganizationSettings": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "organization_settings";
      "enabled": boolean;
      "max_allowed_memberships": number;
      "max_allowed_roles": number;
      "max_role_sets_allowed"?: number;
      "max_allowed_domains": number;
      /**
       * max_allowed_permissions is now a no-op, as permissions are now unlimited
       * @deprecated
       */
      "max_allowed_permissions"?: number;
      /**
       * The role key that a user will be assigned after creating an organization.
       */
      "creator_role": string;
      /**
       * The default for whether an admin can delete an organization with the Frontend API.
       */
      "admin_delete_enabled": boolean;
      "domains_enabled": boolean;
      "slug_disabled"?: boolean;
      "domains_enrollment_modes": Array<"manual_invitation" | "automatic_invitation" | "automatic_suggestion">;
      /**
       * The role key that it will be used in order to create an organization invitation or suggestion.
       */
      "domains_default_role": string;
      /**
       * The role set key that it will be used to create new organizations.
       */
      "initial_role_set_key"?: (string) | null;
    };
    "SvixURL": {
      "svix_url": string;
    };
    "JWTTemplate": {
      "object": "jwt_template";
      "id": string;
      "name": string;
      "claims": Record<string, unknown>;
      "lifetime": number;
      "allowed_clock_skew": number;
      "custom_signing_key": boolean;
      "signing_algorithm": string;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "MachineWithoutScopedMachines": {
      "object": "machine";
      /**
       * Unique identifier for the machine.
       */
      "id": string;
      /**
       * The name of the machine.
       */
      "name": string;
      /**
       * The ID of the instance this machine belongs to.
       */
      "instance_id": string;
      /**
       * Unix timestamp of creation.
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       */
      "updated_at": number;
      /**
       * The default time-to-live (TTL) in seconds for tokens created by this machine.
       */
      "default_token_ttl": number;
    };
    "Machine": (components["schemas"]["MachineWithoutScopedMachines"]) & ({
      /**
       * Array of machines this machine has access to.
       */
      "scoped_machines": Array<components["schemas"]["MachineWithoutScopedMachines"]>;
    });
    "MachineScope": {
      "object": "machine_scope";
      /**
       * The ID of the machine that has access to the target machine.
       */
      "from_machine_id": string;
      /**
       * The ID of the machine that is being accessed.
       */
      "to_machine_id": string;
      /**
       * Unix timestamp of creation.
       */
      "created_at": number;
    };
    "Organizations": {
      "data": Array<components["schemas"]["Organization"]>;
      /**
       * Total number of organizations
       * 
       */
      "total_count": number;
    };
    /**
     * Mappings from source role keys to destination role keys for role reassignment
     */
    "ReassignmentMappings": Record<string, string>;
    "OrganizationWithLogo": (components["schemas"]["Organization"]) & ({
      /**
       * @deprecated
       */
      "logo_url"?: string;
      "image_url": string;
      "has_image": boolean;
    }) & (Record<string, unknown>);
    /**
     * An organization invitation
     */
    "OrganizationInvitation": __Type90;
    "OrganizationInvitations": {
      "data": Array<components["schemas"]["OrganizationInvitation"]>;
      /**
       * Total number of organization invitations
       * 
       */
      "total_count": number;
    };
    "Permission": {
      "object": "permission";
      "id": string;
      "name": string;
      "key": string;
      "description": string;
      "type": string;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "Role": {
      "object": "role";
      "id": string;
      "name": string;
      "key": string;
      "description": (string) | null;
      /**
       * Whether this role is eligible to be an organization creator role
       */
      "is_creator_eligible": boolean;
      "permissions": Array<components["schemas"]["Permission"]>;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "Roles": {
      "data": Array<components["schemas"]["Role"]>;
      /**
       * Total number of roles
       * 
       */
      "total_count": number;
    };
    /**
     * The verification object from an organization domain
     */
    "OrganizationDomainVerification": {
      /**
       * Status of the verification. It can be `unverified`, `verified`, `failed`, or `expired`.
       */
      "status": string;
      /**
       * Name of the strategy used to verify the domain
       */
      "strategy": string;
      /**
       * How many attempts have been made to verify the domain
       */
      "attempts": (number) | null;
      /**
       * Unix timestamp of when the verification will expire
       */
      "expire_at": (number) | null;
      /**
       * Unix timestamp of when ownership was verified. Only populated on `ownership_verification`; null on `affiliation_verification`.
       * 
       */
      "verified_at": (number) | null;
    };
    /**
     * An organization domain
     */
    "OrganizationDomain": {
      /**
       * String representing the object's type. Objects of the same type share the same value. Always `organization_domain`
       * 
       */
      "object": "organization_domain";
      /**
       * Unique identifier for the organization domain
       */
      "id": string;
      /**
       * Unique identifier for the organization
       */
      "organization_id": string;
      /**
       * Name of the organization domain
       */
      "name": string;
      /**
       * Mode of enrollment for the domain
       */
      "enrollment_mode": "manual_invitation" | "automatic_invitation" | "automatic_suggestion" | "enterprise_sso";
      /**
       * Affiliation email address for the domain, if available.
       */
      "affiliation_email_address": (string) | null;
      /**
       * Verification details for the user-facing affiliation between the domain and the organization (e.g. affiliation_email_code).
       * 
       */
      "affiliation_verification": (components["schemas"]["OrganizationDomainVerification"]) & (Record<string, unknown> | null);
      /**
       * Verification details for the underlying DNS domain ownership proof (TXT challenge or dashboard override). Null until ownership has been attempted.
       * 
       */
      "ownership_verification": (components["schemas"]["OrganizationDomainVerification"]) & (Record<string, unknown> | null);
      /**
       * Deprecated alias for `affiliation_verification`. Kept for backward compatibility on the current API version; will be removed in the next API version. Prefer `affiliation_verification`.
       * 
       * @deprecated
       */
      "verification": (components["schemas"]["OrganizationDomainVerification"]) & (Record<string, unknown> | null);
      /**
       * Total number of pending invitations associated with this domain
       */
      "total_pending_invitations": number;
      /**
       * Total number of pending suggestions associated with this domain
       */
      "total_pending_suggestions": number;
      /**
       * Public organization data associated with this domain
       */
      "public_organization_data"?: (components["schemas"]["OrganizationInvitationPublicOrganizationData"]) & (Record<string, unknown> | null);
      /**
       * Unix timestamp when the domain was created
       */
      "created_at": number;
      /**
       * Unix timestamp of the last update to the domain
       */
      "updated_at": number;
    };
    "OrganizationDomains": {
      "data": Array<components["schemas"]["OrganizationDomain"]>;
      /**
       * Total number of organization domains
       * 
       */
      "total_count": number;
    };
    "ProxyCheck": {
      "object": "proxy_check";
      "id": string;
      "domain_id": string;
      /**
       * Unix timestamp of last run.
       * 
       */
      "last_run_at": (number) | null;
      "proxy_url": string;
      "successful": boolean;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "RedirectURL": {
      "object": "redirect_url";
      "id": string;
      "url": string;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "SignInToken": {
      "object": "sign_in_token";
      "id": string;
      "status": "pending" | "accepted" | "revoked";
      "user_id": string;
      "token"?: string;
      "url"?: (string) | null;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "SignUpVerification": (({
      "next_action"?: "needs_prepare" | "needs_attempt" | "";
      "supported_strategies"?: Array<string>;
    } & Record<string, unknown>)) | null;
    "SignUpVerifications": {
      "email_address": components["schemas"]["SignUpVerification"];
      "phone_number": components["schemas"]["SignUpVerification"];
      "web3_wallet": components["schemas"]["SignUpVerification"];
      "external_account": (Record<string, unknown>) | null;
    };
    "SignUp": {
      "object": "sign_up_attempt";
      "id": string;
      "status": "missing_requirements" | "complete" | "abandoned";
      "required_fields": Array<string>;
      "optional_fields": Array<string>;
      "missing_fields": Array<string>;
      "unverified_fields": Array<string>;
      "verifications": components["schemas"]["SignUpVerifications"];
      "username": (string) | null;
      "email_address": (string) | null;
      "phone_number": (string) | null;
      "web3_wallet": (string) | null;
      "password_enabled": boolean;
      "first_name": (string) | null;
      "last_name": (string) | null;
      "unsafe_metadata"?: Record<string, unknown>;
      "public_metadata"?: Record<string, unknown>;
      "custom_action": boolean;
      "external_id": (string) | null;
      "created_session_id": (string) | null;
      "created_user_id": (string) | null;
      /**
       * Unix timestamp at which the user abandoned the sign up attempt.
       * 
       */
      "abandon_at": number;
      /**
       * Unix timestamp at which the user accepted the legal requirements.
       * 
       */
      "legal_accepted_at": (number) | null;
      /**
       * The IANA timezone associated with the sign-up attempt.
       */
      "timezone"?: (string) | null;
      /**
       * The user locale preference for the sign-up specified as a BCP-47 language tag.
       */
      "locale"?: (string) | null;
      /**
       * @deprecated
       */
      "external_account"?: Record<string, unknown>;
    };
    "OAuthApplication": {
      "object": "oauth_application";
      "id": string;
      "instance_id": string;
      "name": string;
      "client_id": string;
      "client_uri": (string) | null;
      "client_image_url": (string) | null;
      "dynamically_registered": boolean;
      "consent_screen_enabled": boolean;
      "pkce_required": boolean;
      /**
       * The active application audience URI, whose registry identity is permanently reserved to this application.
       */
      "audience_uri": (string) | null;
      /**
       * Whether this confidential application accepts token exchanges from its active audience.
       */
      "token_exchange_enabled": boolean;
      "device_authorization_grant_enabled": boolean;
      "public": boolean;
      /**
       * The complete scope ceiling for the OAuth application, as a space-delimited list of built-in and assigned custom scope keys.
       * 
       */
      "scopes": string;
      "redirect_uris": Array<string>;
      /**
       * Deprecated: Use redirect_uris instead.
       * 
       * @deprecated
       */
      "callback_url": string;
      "authorize_url": string;
      "token_fetch_url": string;
      "user_info_url": string;
      "discovery_url": string;
      "token_introspection_url": string;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    };
    "OAuthApplications": {
      "data": Array<components["schemas"]["OAuthApplication"]>;
      /**
       * Total number of OAuth applications
       * 
       */
      "total_count": number;
    };
    "OAuthApplicationWithSecret": (components["schemas"]["OAuthApplication"]) & ({
      /**
       * Empty if public client.
       * 
       */
      "client_secret"?: string;
    });
    "SAMLConnectionAttributeMapping": {
      "user_id": string;
      "email_address": string;
      "first_name": string;
      "last_name": string;
    };
    /**
     * Configuration for the login_hint sent to the IdP on SSO sign-in
     */
    "SAMLConnectionLoginHint": __Type88;
    "SAMLConnection": ((Record<"domain", unknown> | unknown[] | string | number | boolean | null) | (Record<"domains", unknown> | unknown[] | string | number | boolean | null)) & ({
      "object": "saml_connection";
      "id": string;
      "name": string;
      /**
       * @deprecated
       */
      "domain"?: string;
      "domains"?: Array<string>;
      "idp_entity_id": (string) | null;
      "idp_sso_url": (string) | null;
      "idp_certificate": (string) | null;
      /**
       * Unix timestamp (milliseconds) of the start of the IdP certificate validity window (X.509 NotBefore). Null when no certificate is configured.
       * 
       */
      "idp_certificate_issued_at": (number) | null;
      /**
       * Unix timestamp (milliseconds) of the end of the IdP certificate validity window (X.509 NotAfter). Null when no certificate is configured.
       * 
       */
      "idp_certificate_expires_at": (number) | null;
      /**
       * Every IdP signing certificate the connection trusts, primary first. A SAML response verifies against any of them.
       * 
       */
      "idp_certificates": Array<__Type89>;
      "idp_metadata_url"?: (string) | null;
      "idp_metadata"?: (string) | null;
      "acs_url": string;
      "sp_entity_id": string;
      "sp_metadata_url": string;
      "organization_id"?: (string) | null;
      "attribute_mapping"?: components["schemas"]["SAMLConnectionAttributeMapping"];
      "active": boolean;
      "provider": string;
      "user_count": number;
      "sync_user_attributes": boolean;
      "allow_subdomains": boolean;
      "allow_idp_initiated": boolean;
      "disable_additional_identifications": boolean;
      "allow_organization_account_linking": boolean;
      /**
       * Enable or deactivate ForceAuthn
       */
      "force_authn": boolean;
      "login_hint": components["schemas"]["SAMLConnectionLoginHint"];
      "enterprise_connection_id"?: (string) | null;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
    });
    "SAMLConnections": {
      "data": Array<components["schemas"]["SAMLConnection"]>;
      /**
       * Total number of SAML Connections
       * 
       */
      "total_count": number;
    };
    "EnterpriseConnection": {
      "object": "enterprise_connection";
      /**
       * The enterprise connection ID
       */
      "id": string;
      /**
       * The display name of the connection
       */
      "name": string;
      "provider": string;
      "logo_public_url"?: (string) | null;
      /**
       * Whether the enterprise connection is active
       */
      "active": boolean;
      /**
       * Domains associated with the enterprise connection
       */
      "domains": Array<string>;
      /**
       * Organization ID when the connection is linked to an organization
       */
      "organization_id"?: (string) | null;
      /**
       * Controls whether to update the user's attributes on each sign-in
       */
      "sync_user_attributes"?: boolean;
      /**
       * When true, users cannot add additional identifications when using this connection
       */
      "disable_additional_identifications"?: boolean;
      /**
       * Whether this connection supports account linking via organization membership
       */
      "allow_organization_account_linking"?: boolean;
      /**
       * Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning
       */
      "custom_attributes"?: Array<{
        /**
         * Display name for the custom attribute
         */
        "name": string;
        /**
         * Key used to store the attribute in the user's public/private/unsafe metadata
         */
        "key": string;
        /**
         * Path to extract the attribute value from SSO claims (SAML assertions or OIDC claims)
         */
        "sso_path"?: string;
        /**
         * GJSON path to extract the attribute value from SCIM user resources
         */
        "scim_path"?: string;
        /**
         * GJSON path to extract the attribute value from directory sync user resources. Same value as `scim_path`.
         */
        "directory_path"?: string;
        /**
         * When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.
         */
        "multi_valued"?: boolean;
      }>;
      /**
       * Present when the enterprise connection uses SAML
       */
      "saml_connection"?: ({
        /**
         * SAML connection ID
         */
        "id"?: string;
        /**
         * SAML connection display name
         */
        "name"?: string;
        /**
         * IdP entity ID (optional, when connection details are loaded)
         */
        "idp_entity_id"?: (string) | null;
        /**
         * IdP SSO URL (optional, when connection details are loaded)
         */
        "idp_sso_url"?: (string) | null;
        /**
         * Primary IdP X.509 signing certificate (optional, when connection details are loaded)
         */
        "idp_certificate"?: (string) | null;
        /**
         * Unix timestamp (milliseconds) of the primary certificate's X.509 NotBefore
         */
        "idp_certificate_issued_at"?: (number) | null;
        /**
         * Unix timestamp (milliseconds) of the primary certificate's X.509 NotAfter
         */
        "idp_certificate_expires_at"?: (number) | null;
        /**
         * Every IdP signing certificate the connection trusts, primary first. A SAML response verifies against any of them.
         * 
         */
        "idp_certificates"?: Array<__Type89>;
        /**
         * IdP metadata URL (optional, when connection details are loaded)
         */
        "idp_metadata_url"?: (string) | null;
        /**
         * Assertion Consumer Service URL
         */
        "acs_url"?: (string) | null;
        /**
         * Service Provider entity ID
         */
        "sp_entity_id"?: (string) | null;
        /**
         * Service Provider metadata URL
         */
        "sp_metadata_url"?: (string) | null;
        /**
         * Whether the SAML connection is active
         */
        "active"?: boolean;
        /**
         * Whether IdP-initiated SSO is allowed
         */
        "allow_idp_initiated"?: boolean;
        /**
         * Whether subdomains are allowed for domain matching
         */
        "allow_subdomains"?: boolean;
        /**
         * Whether to force re-authentication
         */
        "force_authn"?: boolean;
        /**
         * Configuration for the login_hint sent to the IdP on SSO sign-in
         */
        "login_hint"?: __Type88;
      }) | null;
      /**
       * Present when the enterprise connection uses OIDC or EASIE
       */
      "oauth_config"?: ({
        /**
         * OAuth config ID
         */
        "id"?: string;
        /**
         * Custom OIDC provider display name
         */
        "name"?: string;
        /**
         * OAuth provider key (e.g. oidc_custom, oidc_ghe_*, oidc_gitlab_ent_*)
         */
        "provider_key"?: string;
        /**
         * OAuth client ID
         */
        "client_id"?: (string) | null;
        /**
         * OIDC discovery URL
         */
        "discovery_url"?: (string) | null;
        /**
         * OAuth authorization endpoint URL (present when configured or resolved from discovery)
         */
        "auth_url"?: (string) | null;
        /**
         * OAuth token endpoint URL (present when configured or resolved from discovery)
         */
        "token_url"?: (string) | null;
        /**
         * OIDC userinfo endpoint URL (present when configured or resolved from discovery)
         */
        "user_info_url"?: (string) | null;
        /**
         * Whether PKCE is required for this OAuth client
         */
        "requires_pkce"?: boolean;
        /**
         * Logo URL for the provider
         */
        "logo_public_url"?: (string) | null;
        /**
         * Unix timestamp in milliseconds when the config was created
         */
        "created_at"?: number;
        /**
         * Unix timestamp in milliseconds when the config was last updated
         */
        "updated_at"?: number;
      }) | null;
      /**
       * Unix timestamp in milliseconds when the connection was created
       */
      "created_at": number;
      /**
       * Unix timestamp in milliseconds when the connection was last updated
       */
      "updated_at": number;
    };
    "EnterpriseConnections": {
      "data": Array<components["schemas"]["EnterpriseConnection"]>;
      /**
       * Total number of enterprise connections
       */
      "total_count": number;
    };
    "EnterpriseConnectionTestRun": {
      /**
       * The test run ID
       */
      "id": string;
      /**
       * The status of the test run
       */
      "status": "pending" | "success" | "failed";
      /**
       * The type of enterprise connection the test run was performed against
       */
      "connection_type": "saml" | "oauth";
      /**
       * The user information parsed from the IdP response
       */
      "parsed_user_info"?: ({
        "email_address"?: string;
        "first_name"?: string;
        "last_name"?: string;
        "user_id"?: string;
      }) | null;
      /**
       * Log entries captured during the test run
       */
      "logs"?: Array<{
        "level": string;
        "code"?: string;
        "short_message"?: string;
        "message": string;
      }>;
      /**
       * SAML-specific metadata, present for SAML connections
       */
      "saml"?: ({
        "saml_request"?: string;
        "saml_response"?: string;
        "relay_state"?: string;
      }) | null;
      /**
       * OAuth-specific metadata, present for OIDC connections
       */
      "oauth"?: ({
        "id_token"?: string;
        "access_token"?: string;
        "user_info"?: string;
      }) | null;
      /**
       * Unix timestamp in milliseconds when the test run was created
       */
      "created_at": number;
    };
    "EnterpriseConnectionTestRuns": {
      "data": Array<components["schemas"]["EnterpriseConnectionTestRun"]>;
      /**
       * Total number of test runs
       */
      "total_count": number;
    };
    "EnterpriseConnectionTestRunResponse": {
      /**
       * A short-lived URL that can be used to initiate the test run flow
       */
      "url": string;
    };
    /**
     * The allowlisted user's public data.
     */
    "SSOBypassAllowlistPublicUserData": {
      "first_name": (string) | null;
      "last_name": (string) | null;
      "image_url"?: string;
      "has_image": boolean;
      "identifier": string;
      "username": (string) | null;
      /**
       * Use `image_url` instead.
       * @deprecated
       */
      "profile_image_url": (string) | null;
    };
    /**
     * A user who may verify an email code instead of reaching their identity provider when enterprise SSO is unreachable.
     * 
     */
    "SSOBypassAllowlistUser": {
      "object": "sso_bypass_allowlist_user";
      /**
       * The allowlisted user, and the identifier the delete endpoint takes.
       */
      "user_id": string;
      "public_user_data": components["schemas"]["SSOBypassAllowlistPublicUserData"];
      /**
       * Unix timestamp of creation.
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       */
      "updated_at": number;
    };
    /**
     * The instance's SSO bypass allowlist, deduplicated by user.
     */
    "SSOBypassAllowlistUsers": Array<components["schemas"]["SSOBypassAllowlistUser"]>;
    "TestingToken": {
      "object": "testing_token";
      /**
       * The actual token. This value is meant to be passed in the `__clerk_testing_token` query parameter with requests to the Frontend API.
       */
      "token": string;
      /**
       * Unix timestamp of the token's expiration time.
       * 
       */
      "expires_at": number;
    };
    "AgentTask": {
      "object": "agent_task";
      /**
       * A stable identifier for the agent, unique per agent_name within an instance.
       * 
       */
      "agent_id": string;
      /**
       * A unique identifier for this agent task.
       * 
       */
      "agent_task_id": string;
      /**
       * A unique identifier for this agent task. Deprecated: use agent_task_id instead.
       * 
       * @deprecated
       */
      "task_id": string;
      /**
       * Whether the agent task session is restricted. When true, the session can refresh only its own session token and read. Clerk's Frontend API refuses every other write from a browser client that holds the session, including touch, sign-out, profile and organization writes, sign-in and sign-up, and OAuth approval. It also refuses changing the session's workspace (its active organization).
       * 
       */
      "session_restricted": boolean;
      /**
       * The organization the agent task session starts in, and the only one a restricted session can use. Null means the personal workspace.
       * 
       */
      "session_organization_id"?: (string) | null;
      /**
       * The URL that, when visited, creates a session for the user. Only present in the response to a create request.
       * 
       */
      "url"?: string;
    };
    "WaitlistEntry": {
      "object": "waitlist_entry";
      "id": string;
      "email_address": string;
      "status": "pending" | "invited" | "rejected" | "completed";
      /**
       * Indicates if the waitlist entry is locked. Locked entries are being processed in a batch action and are unavailable for other actions.
       * 
       */
      "is_locked"?: boolean;
      /**
       * Unix timestamp of creation.
       * 
       */
      "created_at": number;
      /**
       * Unix timestamp of last update.
       * 
       */
      "updated_at": number;
      "invitation"?: (components["schemas"]["Invitation"]) & (Record<string, unknown> | null);
    };
    "PaginatedCommercePlanResponse": {
      /**
       * Array of plans.
       */
      "data": Array<components["schemas"]["CommercePlan"]>;
      /**
       * Total number of plans.
       */
      "total_count": number;
    };
    "BillingPriceResponse": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_price";
      /**
       * Unique identifier for the price.
       */
      "id": string;
      /**
       * Unique identifier for the associated plan.
       */
      "plan_id": string;
      /**
       * Unique identifier for the instance.
       */
      "instance_id": string;
      /**
       * The currency code (e.g., "USD").
       */
      "currency": string;
      /**
       * The currency symbol (e.g., "$").
       */
      "currency_symbol": string;
      /**
       * The amount in cents for the price.
       */
      "amount": number;
      /**
       * The monthly amount in cents when billed annually.
       */
      "annual_monthly_amount": number;
      "fee": (components["schemas"]["CommerceMoneyResponse"]);
      "annual_monthly_fee": (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * The description of the price.
       */
      "description"?: (string) | null;
      /**
       * Whether this price is the default price for its plan.
       */
      "is_default": boolean;
      /**
       * Unix timestamp (milliseconds) of creation.
       */
      "created_at": number;
      /**
       * Which billing periods this price supports.
       */
      "supported_billing_periods": "month" | "annual" | "both";
    };
    "PaginatedBillingPriceResponse": {
      /**
       * Array of prices.
       */
      "data": Array<components["schemas"]["BillingPriceResponse"]>;
      /**
       * Total number of prices.
       */
      "total_count": number;
    };
    "CreateBillingPriceRequest": {
      /**
       * The ID of the plan this price belongs to.
       */
      "plan_id": string;
      /**
       * The currency code (e.g., "USD"). Defaults to USD.
       */
      "currency": string;
      /**
       * The monthly amount in cents. Use `0` for a complimentary price. Positive amounts must be at least $1 (100 cents).
       */
      "amount": (number) | null;
      /**
       * The monthly amount in cents when billed annually. Use `0` for a complimentary price. Positive amounts must be at least $1 (100 cents).
       */
      "annual_monthly_amount"?: (number) | null;
      /**
       * An optional description for this custom price.
       */
      "description"?: string;
      /**
       * Which billing periods this price supports. Inferred from amounts if omitted.
       */
      "supported_billing_periods"?: "month" | "annual" | "both";
    };
    "PaginatedCommerceSubscriptionItemResponse": {
      /**
       * Array of subscription items.
       */
      "data": Array<components["schemas"]["CommerceSubscriptionItem"]>;
      /**
       * Total number of subscription items.
       */
      "total_count": number;
    };
    "ExtendFreeTrialRequest": {
      /**
       * RFC3339 timestamp to extend the free trial to.
       * Must be in the future and not more than 365 days from now.
       */
      "extend_to": string;
    };
    "FeatureResponse-2": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "feature";
      /**
       * Unique identifier for the feature.
       */
      "id": string;
      /**
       * The name of the feature.
       */
      "name": string;
      /**
       * The description of the feature.
       */
      "description": string;
      /**
       * The URL-friendly slug for the feature.
       */
      "slug": string;
      /**
       * The URL of the feature's avatar image.
       */
      "avatar_url": string;
    };
    "CommercePlan-2": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_plan";
      /**
       * Unique identifier for the commerce plan.
       */
      "id": string;
      /**
       * The name of the commerce plan.
       */
      "name": string;
      "fee": (components["schemas"]["CommerceMoneyResponse"]);
      "annual_monthly_fee": (components["schemas"]["CommerceMoneyResponse"]);
      "annual_fee": (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * The amount in cents for the plan.
       */
      "amount": number;
      /**
       * The formatted amount as a string (e.g., "$49.99").
       */
      "amount_formatted": string;
      /**
       * The monthly amount in cents when billed annually.
       */
      "annual_monthly_amount": number;
      /**
       * The formatted annual monthly amount as a string.
       */
      "annual_monthly_amount_formatted": string;
      /**
       * The total annual amount in cents.
       */
      "annual_amount": number;
      /**
       * The formatted annual amount as a string.
       */
      "annual_amount_formatted": string;
      /**
       * The currency symbol (e.g., "$").
       */
      "currency_symbol": string;
      /**
       * The currency code (e.g., "USD").
       */
      "currency": string;
      /**
       * The description of the commerce plan.
       */
      "description": string;
      /**
       * The ID of the product this plan belongs to.
       */
      "product_id": string;
      /**
       * Whether this is the default plan.
       */
      "is_default": boolean;
      /**
       * Whether this is a recurring plan.
       */
      "is_recurring": boolean;
      /**
       * Whether this plan is publicly visible.
       */
      "publicly_visible": boolean;
      /**
       * Whether this plan has a base fee.
       */
      "has_base_fee": boolean;
      /**
       * The types of payers that can use this plan.
       */
      "payer_type": Array<string>;
      /**
       * The payer type this plan is designed for.
       */
      "for_payer_type": string;
      /**
       * The URL-friendly slug for the plan.
       */
      "slug": string;
      /**
       * The URL of the plan's avatar image.
       */
      "avatar_url": string;
      /**
       * The billing period for the plan.
       */
      "period"?: string;
      /**
       * The billing interval.
       */
      "interval"?: number;
      /**
       * The features included in this plan.
       */
      "features": Array<components["schemas"]["FeatureResponse-2"]>;
      /**
       * Whether free trial is enabled for this plan.
       */
      "free_trial_enabled"?: boolean;
      /**
       * Number of free trial days for this plan.
       */
      "free_trial_days"?: (number) | null;
    };
    "CommercePaymentSourceResponse": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_source";
      /**
       * Unique identifier for the payment source.
       */
      "id": string;
      /**
       * Unique identifier for the payer.
       */
      "payer_id": string;
      /**
       * The payment method type.
       */
      "payment_method": "card" | "apple_pay" | "google_pay";
      /**
       * Whether this is the default payment source for the payer.
       */
      "is_default"?: (boolean) | null;
      /**
       * The payment gateway.
       */
      "gateway": string;
      /**
       * External ID in the payment gateway.
       */
      "gateway_external_id": string;
      /**
       * External account ID in the payment gateway.
       */
      "gateway_external_account_id"?: (string) | null;
      /**
       * Last 4 digits of the card (for card payment sources).
       */
      "last4": string;
      /**
       * Status of the payment source.
       */
      "status": "active" | "disconnected";
      /**
       * Type of wallet (if applicable).
       */
      "wallet_type": string;
      /**
       * Type of card (if applicable).
       */
      "card_type": string;
      /**
       * Card expiration year (for card payment sources).
       */
      "expiry_year"?: number;
      /**
       * Card expiration month (for card payment sources).
       */
      "expiry_month"?: number;
      /**
       * Unix timestamp (in milliseconds) when the payment source was created.
       */
      "created_at": number;
      /**
       * Unix timestamp (in milliseconds) when the payment source was last updated.
       */
      "updated_at": number;
      /**
       * Whether this payment source can be removed.
       */
      "is_removable"?: (boolean) | null;
    };
    "CommercePayerResponse-2": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_payer";
      /**
       * Unique identifier for the payer.
       */
      "id": string;
      /**
       * Unique identifier for the Clerk instance.
       */
      "instance_id": string;
      /**
       * User ID for user-type payers.
       */
      "user_id"?: string;
      /**
       * First name of the payer.
       */
      "first_name": string;
      /**
       * Last name of the payer.
       */
      "last_name": string;
      /**
       * Email address of the payer.
       */
      "email": string;
      /**
       * Organization ID for org-type payers.
       */
      "organization_id"?: string;
      /**
       * Organization name for org-type payers.
       */
      "organization_name"?: string;
      /**
       * URL of the payer's image/avatar.
       */
      "image_url": string;
      /**
       * Current credits balance for the payer.
       */
      "credits_balance"?: components["schemas"]["CommerceMoneyResponse"];
      /**
       * Unix timestamp (in milliseconds) when the payer was created.
       */
      "created_at": number;
      /**
       * Unix timestamp (in milliseconds) when the payer was last updated.
       */
      "updated_at": number;
    };
    "CommerceSubscriptionItem-2": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_subscription_item";
      /**
       * Unique identifier for the subscription item.
       */
      "id": string;
      /**
       * Unique identifier for the Clerk instance.
       */
      "instance_id": string;
      /**
       * Current status of the subscription item.
       */
      "status": "active" | "ended" | "past_due" | "upcoming" | "incomplete" | "abandoned";
      /**
       * Credit information (only available in PaymentAttempt events).
       */
      "credit"?: (components["schemas"]["CommerceSubscriptionCreditResponse"]);
      /**
       * Unique identifier for the associated plan.
       */
      "plan_id": string;
      /**
       * Unique identifier for the associated price
       */
      "price_id"?: string;
      /**
       * The associated commerce plan.
       */
      "plan": (components["schemas"]["CommercePlan-2"]);
      /**
       * The billing period for this subscription.
       */
      "plan_period": "month" | "annual";
      /**
       * Unique identifier for the payment source.
       */
      "payment_source_id": string;
      /**
       * The payment source associated with this subscription.
       */
      "payment_source"?: (components["schemas"]["CommercePaymentSourceResponse"]);
      /**
       * Total amount paid over the lifetime of this subscription.
       */
      "lifetime_paid"?: (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * Current amount for this subscription.
       */
      "amount"?: (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * Information about the next invoice.
       */
      "next_invoice"?: (components["schemas"]["CommerceSubscriptionItemNextPaymentResponse"]);
      /**
       * Information about the next payment.
       */
      "next_payment"?: (components["schemas"]["CommerceSubscriptionItemNextPaymentResponse"]);
      /**
       * Unique identifier for the payer.
       */
      "payer_id": string;
      /**
       * The payer associated with this subscription.
       */
      "payer"?: (components["schemas"]["CommercePayerResponse-2"]);
      /**
       * Whether this subscription is currently on a free trial.
       */
      "is_free_trial": boolean;
      /**
       * Unix timestamp (in milliseconds) when the current period started.
       */
      "period_start"?: (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the current period ends.
       */
      "period_end"?: (number) | null;
      /**
       * Date used for proration calculations.
       */
      "proration_date": string;
      /**
       * Unix timestamp (in milliseconds) when the subscription was canceled.
       */
      "canceled_at"?: (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the subscription became past due.
       */
      "past_due_at"?: (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the subscription ended.
       */
      "ended_at"?: (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the subscription was created.
       */
      "created_at": number;
      /**
       * Unix timestamp (in milliseconds) when the subscription was last updated.
       */
      "updated_at": number;
    };
    "PriceTransitionRequest": {
      /**
       * The current price ID of the subscription item.
       */
      "from_price_id": string;
      /**
       * The target price ID to transition to.
       */
      "to_price_id": string;
    };
    "CommercePriceTransitionDetails": {
      "previous_plan": components["schemas"]["CommercePlan-2"];
      "previous_price": components["schemas"]["BillingPriceResponse"];
      /**
       * Unix timestamp (milliseconds) when the new price takes effect.
       */
      "effective_at": number;
      /**
       * When the new price takes effect.
       */
      "effective_mode": "immediate" | "end_of_period";
      /**
       * Unix timestamp (milliseconds) for the next billing date.
       */
      "next_billing_date"?: (number) | null;
      /**
       * Whether an immediate charge was made.
       */
      "charged_immediately": boolean;
      /**
       * Amount charged immediately, if any.
       */
      "immediate_charge"?: (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * The status of the previous subscription item after transition.
       */
      "previous_subscription_item_status": "canceled" | "ended" | "abandoned";
      /**
       * The ID of the previous subscription item.
       */
      "previous_subscription_item_id": string;
    };
    "CommercePriceTransitionResponse": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_price_transition";
      "subscription_item": components["schemas"]["CommerceSubscriptionItem-2"];
      "transition": components["schemas"]["CommercePriceTransitionDetails"];
    };
    "ApplyCommerceDiscountRequest": {
      /**
       * The ID of the discount to apply to the subscription item.
       */
      "discount_id": string;
    };
    "CommerceDiscountRedemptionResponse": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_discount_redemption";
      /**
       * Unique identifier for the discount redemption.
       */
      "id": string;
      /**
       * Unique identifier for the subscription item the discount was applied to.
       */
      "subscription_item_id": string;
      /**
       * Unique identifier for the discount that was applied.
       */
      "discount_id": string;
      /**
       * The display name of the discount.
       */
      "name"?: string;
      /**
       * How the discount was applied to the subscription item.
       */
      "source": "promotion" | "manual" | "promo_code";
      /**
       * The promo code used to redeem the discount, when applicable.
       */
      "promo_code"?: string;
      /**
       * The snapshotted discount effect.
       */
      "effect"?: "percentage" | "fixed_amount";
      /**
       * Percent off when the effect is percentage.
       */
      "percent_off"?: (number) | null;
      /**
       * Fixed amount off when the effect is fixed_amount.
       */
      "amount_off"?: (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * How much this discount takes off the subscription item's next renewal charge.
       * Present for either effect when next-payment data is available.
       */
      "amount"?: (components["schemas"]["CommerceMoneyResponse"]);
      /**
       * Remaining billing cycles the discount applies to. Null means the discount lasts forever.
       */
      "cycles_remaining": (number) | null;
      /**
       * Number of billing cycles the discount has already been applied to.
       */
      "cycles_applied": number;
      /**
       * Current status of the discount redemption.
       */
      "status"?: "active" | "exhausted" | "removed";
      /**
       * Unix timestamp (in milliseconds) when the discount was redeemed.
       */
      "redeemed_at": number;
      /**
       * Identifier of the actor that redeemed the discount, when available.
       */
      "redeemed_by": (string) | null;
    };
    "BillingPaymentAttempt": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_payment";
      /**
       * Unique identifier for the payment attempt.
       */
      "id": string;
      /**
       * Unique identifier for the associated payment.
       */
      "payment_id": string;
      /**
       * The ID of the instance this payment attempt belongs to.
       */
      "instance_id": string;
      /**
       * Type of charge for this payment attempt.
       */
      "charge_type": string;
      /**
       * Unique identifier for the payee.
       */
      "payee_id": string;
      /**
       * The payee associated with this payment attempt.
       */
      "payee": Record<string, unknown>;
      /**
       * Unique identifier for the payer.
       */
      "payer_id": string;
      /**
       * The payer associated with this payment attempt.
       */
      "payer": components["schemas"]["CommercePayerResponse"];
      /**
       * Unique identifier for the associated subscription item.
       */
      "subscription_item_id"?: string;
      /**
       * The subscription item associated with this payment attempt.
       */
      "subscription_item"?: Record<string, unknown>;
      /**
       * The amount for this payment attempt.
       */
      "amount": components["schemas"]["CommerceMoneyResponse"];
      /**
       * Totals breakdown for this payment attempt.
       */
      "totals"?: (components["schemas"]["CommerceTotalsResponse-2"]);
      /**
       * Unique identifier for the payment method.
       */
      "payment_method_id": string;
      /**
       * The payment method used for this payment attempt.
       */
      "payment_method": components["schemas"]["CommercePaymentMethodResponse"];
      /**
       * Unique identifier for the associated statement.
       */
      "statement_id": string;
      /**
       * External identifier from the payment gateway.
       */
      "gateway_external_id": (string) | null;
      /**
       * External URL from the payment gateway.
       */
      "gateway_external_url": (string) | null;
      /**
       * The current status of the payment attempt.
       */
      "status": "pending" | "paid" | "failed";
      /**
       * Unix timestamp (in milliseconds) when the payment was completed.
       */
      "paid_at": (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the payment failed to be processed.
       */
      "failed_at": (number) | null;
      /**
       * Unix timestamp (in milliseconds) when the payment attempt was created.
       */
      "created_at": number;
      /**
       * Unix timestamp (in milliseconds) when the payment attempt was last updated.
       */
      "updated_at": number;
    };
    "BillingStatement": {
      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      "object": "commerce_statement";
      /**
       * Unique identifier for the billing statement.
       */
      "id": string;
      /**
       * The ID of the instance this statement belongs to.
       */
      "instance_id": string;
      /**
       * Unix timestamp (in milliseconds) when the statement was created.
       */
      "timestamp": number;
      /**
       * The payer associated with this statement.
       */
      "payer": components["schemas"]["CommercePayerResponse"];
      /**
       * The current status of the statement.
       */
      "status": "open" | "closed";
      /**
       * Totals for the statement.
       */
      "totals": {
        /**
         * The grand total amount for the statement.
         */
        "grand_total": components["schemas"]["CommerceMoneyResponse"];
        /**
         * The subtotal amount for the statement (base fee + unit price totals).
         */
        "subtotal": components["schemas"]["CommerceMoneyResponse"];
        /**
         * The base plan fee before unit pricing.
         */
        "base_fee": components["schemas"]["CommerceMoneyResponse"];
        /**
         * The tax total amount for the statement.
         */
        "tax_total": components["schemas"]["CommerceMoneyResponse"];
      };
      /**
       * Array of statement groups.
       */
      "groups": Array<{
        /**
         * String representing the object's type. Objects of the same type share the same value.
         */
        "object": "commerce_statement_group";
        /**
         * Unix timestamp (in milliseconds) of the date the group's payment attempts were created
         */
        "timestamp": number;
        /**
         * The payment attempts included in the group
         */
        "items": Array<components["schemas"]["BillingPaymentAttempt"]>;
      }>;
    };
    "PaginatedBillingStatementResponse": {
      /**
       * Array of billing statements.
       */
      "data": Array<components["schemas"]["BillingStatement"]>;
      /**
       * Total number of billing statements.
       */
      "total_count": number;
    };
    "PaginatedBillingPaymentAttemptResponse": {
      /**
       * Array of billing payment attempts.
       */
      "data": Array<components["schemas"]["BillingPaymentAttempt"]>;
      /**
       * Total number of billing payment attempts.
       */
      "total_count": number;
    };
    "Permissions": {
      "data": Array<components["schemas"]["Permission"]>;
      /**
       * Total number of permissions
       * 
       */
      "total_count": number;
    };
    /**
     * A role within a role set
     */
    "RoleSetItem": {
      "object": "role_set_item";
      /**
       * The unique identifier of the role
       */
      "id": string;
      /**
       * The name of the role
       */
      "name": string;
      /**
       * The key of the role (e.g., "org:admin", "org:member")
       */
      "key": string;
      /**
       * Optional description of the role
       */
      "description": (string) | null;
      /**
       * The number of members assigned to this role within the role set
       */
      "members_count"?: (number) | null;
      /**
       * Whether this role has any members assigned within the role set
       */
      "has_members"?: (boolean) | null;
      /**
       * Unix timestamp of role creation
       */
      "created_at": number;
      /**
       * Unix timestamp of last role update
       */
      "updated_at": number;
    };
    /**
     * Information about an ongoing role set migration
     */
    "RoleSetMigration": {
      "object": "role_set_migration";
      /**
       * The unique identifier of the migration
       */
      "id": string;
      /**
       * The organization ID if the migration is scoped to a specific organization
       */
      "organization_id"?: (string) | null;
      /**
       * The instance ID this migration belongs to
       */
      "instance_id": string;
      /**
       * The ID of the source role set being migrated from
       */
      "source_role_set_id": string;
      /**
       * The ID of the destination role set being migrated to
       */
      "dest_role_set_id"?: (string) | null;
      /**
       * What triggered this migration (e.g., "role_set_deletion", "role_removal")
       */
      "trigger_type": string;
      /**
       * Current status of the migration (e.g., "enqueued", "in_progress", "completed")
       */
      "status": string;
      /**
       * Number of members that have been migrated so far
       */
      "migrated_members": number;
      /**
       * Role key mappings from source to destination roles
       */
      "mappings"?: (Record<string, string>) | null;
      /**
       * Unix timestamp when the migration started
       */
      "started_at"?: (number) | null;
      /**
       * Unix timestamp when the migration completed
       */
      "completed_at"?: (number) | null;
      /**
       * Unix timestamp of migration creation
       */
      "created_at": number;
      /**
       * Unix timestamp of last migration update
       */
      "updated_at": number;
    };
    /**
     * A role set defines a collection of roles that can be assigned to organization members
     */
    "RoleSet": {
      "object": "role_set";
      /**
       * The unique identifier of the role set
       */
      "id": string;
      /**
       * The name of the role set
       */
      "name": string;
      /**
       * A unique key for the role set (e.g., "role_set:default")
       */
      "key": string;
      /**
       * Optional description of the role set
       */
      "description": (string) | null;
      /**
       * The list of roles in this role set
       */
      "roles": Array<components["schemas"]["RoleSetItem"]>;
      /**
       * The default role assigned to new organization members
       */
      "default_role"?: (components["schemas"]["RoleSetItem"]);
      /**
       * The role assigned to the creator of an organization
       */
      "creator_role"?: (components["schemas"]["RoleSetItem"]);
      /**
       * The type of the role set ("initial" or "custom")
       */
      "type": "initial" | "custom";
      /**
       * Active migration information, only present when status is "enqueued" or "in_progress"
       */
      "role_set_migration"?: (components["schemas"]["RoleSetMigration"]);
      /**
       * Unix timestamp of role set creation
       */
      "created_at": number;
      /**
       * Unix timestamp of last role set update
       */
      "updated_at": number;
    };
    "RoleSets": {
      "data": Array<components["schemas"]["RoleSet"]>;
      /**
       * Total number of role sets
       */
      "total_count": number;
    };
    /**
     * Application context information.
     */
    "LogApplicationContext": {
      /**
       * The application ID.
       */
      "id"?: (string) | null;
      /**
       * The application name.
       */
      "name"?: (string) | null;
    };
    /**
     * Domain context information.
     */
    "LogDomainContext": {
      /**
       * The domain ID.
       */
      "id"?: (string) | null;
      /**
       * The domain name.
       */
      "name"?: (string) | null;
    };
    /**
     * Environment context for the log event.
     */
    "LogEnvironmentContext": {
      /**
       * The environment type (e.g., "development", "production").
       */
      "type"?: (string) | null;
      "application"?: components["schemas"]["LogApplicationContext"];
      "domain"?: components["schemas"]["LogDomainContext"];
      "primary_domain"?: components["schemas"]["LogDomainContext"];
    };
    /**
     * Browser information.
     */
    "LogBrowserContext": {
      /**
       * The browser name.
       */
      "name"?: (string) | null;
      /**
       * The browser version.
       */
      "version"?: (string) | null;
    };
    /**
     * Geographic location information.
     */
    "LogLocationContext": {
      /**
       * The city name.
       */
      "city"?: (string) | null;
      /**
       * The country, as recorded for the event.
       */
      "country"?: (string) | null;
      /**
       * The ISO 3166-1 alpha-2 code of `country`. Omitted when the
       * country cannot be resolved to a known code.
       */
      "country_code"?: string;
    };
    /**
     * Device information for the log event.
     */
    "LogDeviceContext": {
      /**
       * The IP address of the client.
       */
      "ip_address"?: (string) | null;
      /**
       * The user agent string of the client.
       */
      "user_agent"?: (string) | null;
      "browser"?: components["schemas"]["LogBrowserContext"];
      /**
       * The type of device (e.g., "desktop", "mobile", "tablet").
       */
      "device_type"?: (string) | null;
      /**
       * Whether the device is a mobile device.
       */
      "is_mobile"?: (boolean) | null;
      "location"?: components["schemas"]["LogLocationContext"];
      /**
       * The version of Clerk.js used by the client.
       */
      "clerk_js_version"?: (string) | null;
      /**
       * Whether the client is a native application.
       */
      "is_native"?: (boolean) | null;
    };
    /**
     * Context information about the environment and device where the event occurred.
     */
    "LogContext": {
      "environment"?: components["schemas"]["LogEnvironmentContext"];
      "device"?: components["schemas"]["LogDeviceContext"];
    };
    /**
     * A log entry representing a recorded event.
     */
    "Log": {
      /**
       * String representing the object's type. Always "log".
       */
      "object": string;
      /**
       * Unique identifier for the log event.
       */
      "id": string;
      /**
       * The timestamp when the event occurred (Unix timestamp in milliseconds).
       */
      "event_time": number;
      /**
       * The ID of whoever triggered the event. `actor_type` says what kind
       * of principal it is: an end user, a Clerk Dashboard user, an
       * instance key, an API key, an integration, or Clerk itself. In an
       * impersonated session, it is the impersonated user and
       * `impersonator` holds whoever started the impersonation.
       */
      "actor": string;
      /**
       * The kind of principal the `actor` identifies, classified when the
       * event was recorded: `user` (an end user of your application),
       * `dashboard_user` (a member of your Clerk Dashboard workspace),
       * `instance_key`, `api_key`, `integration`, or `clerk_system`.
       */
      "actor_type"?: string;
      /**
       * The impersonator that performed the action.
       */
      "impersonator"?: ({
        /**
         * The user ID of the impersonator.
         */
        "user_id"?: (string) | null;
      }) | null;
      /**
       * The ID of the resource the event is about, such as a user or an
       * organization. A change to a child record, such as an email address
       * or a membership, uses the ID of its parent user or organization.
       * Events that affect several resources use their lowest common
       * parent, and side effects use the primary resource's subject. The
       * instance ID is used when nothing more specific applies.
       * Events in the same flow can have different subjects; use
       * `group_id` to follow a flow.
       */
      "subject": string;
      /**
       * The type of the log event.
       */
      "type": string;
      /**
       * The client ID of the request. Set on FAPI requests, unset on BAPI requests.
       */
      "client_id"?: (string) | null;
      /**
       * The source service that generated the event.
       */
      "source": (string) | null;
      /**
       * The ID of the session the event occurred in, if any.
       */
      "session_id"?: (string) | null;
      /**
       * Trace ID for distributed tracing (32 hex characters).
       */
      "trace_id": string;
      /**
       * Span ID for distributed tracing (16 hex characters).
       */
      "span_id": string;
      /**
       * Parent span ID for hierarchical tracing.
       */
      "parent_span_id"?: (string) | null;
      "event_context": components["schemas"]["LogContext"];
      /**
       * The ID of the event group (a flow such as a sign-in) the event
       * belongs to, e.g. a sign-in ID. Null for an event outside any group.
       */
      "group_id"?: (string) | null;
      /**
       * The kind of event group the event belongs to, e.g. `sign_in`. Null for an event outside any group.
       */
      "group_type"?: (string) | null;
      /**
       * When the event's group started (Unix timestamp in milliseconds). Null for an event outside any group.
       */
      "group_started_at"?: (number) | null;
      /**
       * Present only when the request selected payload fields via
       * `payload_fields`. Partial by construction: contains just the
       * requested fields, keyed by their dot-paths, with fields absent
       * from this event's payload omitted (an empty object when the
       * event carries none of them). Use the single-event endpoint for
       * the full payload.
       */
      "payload"?: Record<string, unknown>;
    };
    /**
     * An event group in the grouped log list: the events of one flow, such
     * as a sign-in, shown as a single item.
     */
    "LogGroup": {
      /**
       * String representing the object's type. Always "log_group".
       */
      "object": "log_group";
      /**
       * The group's ID, e.g. a sign-in ID.
       */
      "group_id": string;
      /**
       * The kind of flow the group collects, e.g. `sign_in`.
       */
      "group_type": string;
      /**
       * When the flow started (Unix timestamp in milliseconds). The list sorts groups by it.
       */
      "started_at": number;
      /**
       * The number of events in the group.
       */
      "event_count": number;
      /**
       * How many of the group's events matched the request's event filters. Present only when event filters were applied.
       */
      "matched_event_count"?: number;
      /**
       * How the flow ended: `completed`, `failed`, or `abandoned` when
       * nothing concluded it before its abandon deadline passed (a
       * sign-in or sign-up nobody finished). Null while the flow is still
       * going.
       */
      "status": (string) | null;
      /**
       * A display label for `status`. Null when `status` is.
       */
      "status_label": (string) | null;
      /**
       * Who the flow is about: the user ID of the latest event in the
       * group whose subject is a user, or, when the flow never
       * identified a user, the first event's subject (usually the
       * instance ID). Unlike `first_event.subject`, it names the user
       * even when the flow started before the user was known.
       */
      "subject": string;
      /**
       * The group's first log, even when event filters left it out of
       * `events`, for showing how the flow started (subject, IP,
       * location).
       */
      "first_event": (components["schemas"]["Log"]);
      /**
       * The group's first events, oldest first. Only events matching the request's event filters when any were applied.
       */
      "events": Array<components["schemas"]["Log"]>;
      /**
       * Whether the group has more events than `events` holds. Load them from the group events endpoint.
       */
      "has_more_events": boolean;
      /**
       * When `has_more_events` is true, the `starting_after` to pass to the group events endpoint to load the rest. Null otherwise.
       */
      "events_cursor": (string) | null;
    };
    /**
     * One payload field, addressed by dot-path.
     */
    "LogSchemaField": {
      /**
       * The field's dot-path (nested fields use dots, e.g.
       * `captcha_attempt_payload.provider`) — the exact string
       * `payload_filter` and `payload_fields` accept.
       */
      "path": string;
      /**
       * The field's data type.
       */
      "type": "string" | "boolean" | "integer" | "number";
      /**
       * Whether the field is optional in the payload. Note that even
       * non-optional fields can be absent from a stored event when they
       * held their zero value at record time.
       */
      "optional": boolean;
      /**
       * The accepted values, present for enum-backed fields (which have
       * type `string`).
       */
      "enum"?: Array<string>;
    };
    /**
     * The payload schema of a log event type: the fields its payload
     * carries, addressed by the dot-paths that `payload_filter` and
     * `payload_fields` accept. Field entries use JSON Schema vocabulary
     * (`type` is the data type, `enum` the accepted values); the event
     * type identifier lives in `event_type`.
     */
    "LogSchema": {
      /**
       * String representing the object's type. Always "log_schema".
       */
      "object": string;
      /**
       * The event type this schema describes: a concrete type
       * (`sign_in.completed`) or a trailing-`*` wildcard (`sign_in.*`).
       * A bare family name in the request (`sign_in`) is normalized to
       * its wildcard form here.
       */
      "event_type": string;
      /**
       * Human-readable description of the event type. Present only for
       * concrete types.
       */
      "description"?: string;
      /**
       * Severity of the event type (e.g. `info`, `success`,
       * `warning_external`). Present only for concrete types.
       */
      "severity"?: string;
      /**
       * The documentation group the event type belongs to. Present only
       * for concrete types.
       */
      "docs_group"?: string;
      /**
       * The concrete event types a wildcard expanded to. Present only
       * for wildcard lookups, whose `fields` are the intersection across
       * these types.
       */
      "matched_event_types"?: Array<string>;
      "fields": Array<components["schemas"]["LogSchemaField"]>;
    };
    /**
     * The schema of every log event type the instance can see, sorted by
     * `event_type`. Not paginated.
     */
    "LogSchemaList": {
      /**
       * String representing the object's type. Always "list".
       */
      "object": string;
      /**
       * One schema per concrete event type, each the same as the
       * response to a lookup by that type.
       */
      "data": Array<components["schemas"]["LogSchema"]>;
      /**
       * Total number of event type schemas in the list.
       */
      "total_count": number;
    };
    /**
     * A log entry with the full event payload. Returned by the
     * single-event endpoint. List responses use Log, whose payload is
     * absent unless specific fields were requested via `payload_fields`.
     */
    "LogWithPayload": (components["schemas"]["Log"]) & ({
      /**
       * Additional event-specific data.
       */
      "payload": Record<string, unknown>;
    });
    /**
     * A directory configuration for provisioning users via SCIM protocol.
     */
    "SCIMDirectory": {
      /**
       * String representing the object's type. Always "scim_directory".
       */
      "object": "scim_directory";
      /**
       * Unique identifier for the directory.
       */
      "id": string;
      /**
       * A human-friendly name for the directory.
       */
      "name": string;
      /**
       * The ID of the associated enterprise connection.
       */
      "enterprise_connection_id"?: (string) | null;
      /**
       * The SCIM endpoint URL for this directory.
       */
      "endpoint_url": string;
      /**
       * The identity provider for this directory.
       */
      "provider": string;
      /**
       * Whether the directory is enabled.
       */
      "enabled": boolean;
      /**
       * Whether syncing is paused. A paused directory rejects SCIM requests and skips
       * scheduled syncs, but keeps the organization memberships it granted. Disabling a directory
       * removes them instead.
       */
      "paused": boolean;
      /**
       * Whether group-to-role mapping is enabled for this directory.
       */
      "group_role_mapping_enabled": boolean;
      /**
       * Mapping of user attributes to the SCIM attribute paths they are extracted from.
       */
      "attribute_mapping": Record<string, string>;
      /**
       * Custom attributes to map from the IdP to the user's profile via SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.
       */
      "custom_attributes"?: Array<{
        /**
         * Display name for the custom attribute
         */
        "name"?: string;
        /**
         * Key used to store the attribute in the user's public/private/unsafe metadata
         */
        "key"?: string;
        /**
         * Path to extract the attribute value from SSO claims (SAML assertions or OIDC claims)
         */
        "sso_path"?: string;
        /**
         * GJSON path to extract the attribute value from SCIM user resources
         */
        "scim_path"?: string;
        /**
         * GJSON path to extract the attribute value from directory sync user resources. Same value as `scim_path`.
         */
        "directory_path"?: string;
        /**
         * When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.
         */
        "multi_valued"?: boolean;
      }>;
      /**
       * The API key for authenticating SCIM requests. Only returned when the directory is created or the key is rotated.
       */
      "api_key"?: (string) | null;
      /**
       * Unix timestamp when the directory was created.
       */
      "created_at": number;
      /**
       * Unix timestamp when the directory was last updated.
       */
      "updated_at": number;
    };
    "SCIMDirectories": Array<components["schemas"]["SCIMDirectory"]>;
    /**
     * A mapping from a SCIM group to an organization role. Members of the group are assigned the role; the lowest-precedence match wins when a user belongs to multiple mapped groups.
     */
    "SCIMGroupRoleMapping": {
      /**
       * String representing the object's type. Always "scim_group_role_mapping".
       */
      "object": "scim_group_role_mapping";
      /**
       * Unique identifier for the SCIM group role mapping.
       */
      "id": string;
      /**
       * The ID of the directory this mapping belongs to.
       */
      "scim_directory_id": string;
      /**
       * The ID of the directory this mapping belongs to. Same value as `scim_directory_id`.
       */
      "directory_id": string;
      /**
       * The SCIM group ID from the identity provider.
       */
      "scim_group_id": string;
      /**
       * The group ID from the identity provider. Same value as `scim_group_id`.
       */
      "directory_group_id": string;
      /**
       * The display name of the SCIM group, as reported by the identity provider.
       */
      "scim_group_display_name": string;
      /**
       * The display name of the group, as reported by the identity provider. Same value as `scim_group_display_name`.
       */
      "directory_group_display_name": string;
      "role"?: components["schemas"]["Role"];
      /**
       * Mapping precedence, starting at 1. Lower values take priority when a user belongs to multiple mapped groups.
       */
      "precedence": number;
      /**
       * Unix timestamp (milliseconds) of when the mapping was created.
       */
      "created_at": number;
      /**
       * Unix timestamp (milliseconds) of when the mapping was last updated.
       */
      "updated_at": number;
    };
    "SCIMGroupRoleMappings": Array<components["schemas"]["SCIMGroupRoleMapping"]>;
    /**
     * A directory configuration for provisioning users from an identity provider.
     */
    "Directory": {
      /**
       * String representing the object's type. Always "directory".
       */
      "object": "directory";
      /**
       * Unique identifier for the directory.
       */
      "id": string;
      /**
       * A human-friendly name for the directory.
       */
      "name": string;
      /**
       * The ID of the associated enterprise connection.
       */
      "enterprise_connection_id"?: (string) | null;
      /**
       * The provisioning endpoint URL for this directory.
       */
      "endpoint_url": string;
      /**
       * The identity provider for this directory.
       */
      "provider": string;
      /**
       * Whether the directory is enabled.
       */
      "enabled": boolean;
      /**
       * Whether syncing is paused. A paused directory rejects provisioning requests and skips
       * scheduled syncs, but keeps the organization memberships it granted. Disabling a directory
       * removes them instead.
       */
      "paused": boolean;
      /**
       * Whether group-to-role mapping is enabled for this directory.
       */
      "group_role_mapping_enabled": boolean;
      /**
       * Mapping of user attributes to the directory attribute paths they are extracted from.
       */
      "attribute_mapping": Record<string, string>;
      /**
       * Custom attributes to map from the IdP to the user's profile via directory sync. Requires the custom attributes feature to be enabled for the instance.
       */
      "custom_attributes"?: Array<{
        /**
         * Display name for the custom attribute
         */
        "name"?: string;
        /**
         * Key used to store the attribute in the user's public/private/unsafe metadata
         */
        "key"?: string;
        /**
         * Path to extract the attribute value from SSO claims (SAML assertions or OIDC claims)
         */
        "sso_path"?: string;
        /**
         * The legacy name for `directory_path`. Carries the same value.
         */
        "scim_path"?: string;
        /**
         * GJSON path to extract the attribute value from directory sync user resources
         */
        "directory_path"?: string;
        /**
         * When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.
         */
        "multi_valued"?: boolean;
      }>;
      /**
       * The API key for authenticating provisioning requests. Only returned when the directory is created or the key is rotated.
       */
      "api_key"?: (string) | null;
      /**
       * Unix timestamp when the directory was created.
       */
      "created_at": number;
      /**
       * Unix timestamp when the directory was last updated.
       */
      "updated_at": number;
    };
    "Directories": Array<components["schemas"]["Directory"]>;
    /**
     * A group reported by the identity provider for a directory.
     */
    "DirectoryGroup": {
      /**
       * String representing the object's type. Always "directory_group".
       */
      "object": "directory_group";
      /**
       * The group ID from the identity provider.
       */
      "id": string;
      /**
       * The display name of the group.
       */
      "display_name": string;
      /**
       * Unix timestamp (milliseconds) of when the group was last updated on the identity provider.
       */
      "updated_at": number;
    };
    /**
     * A member of a group reported by the identity provider for a directory.
     */
    "DirectoryGroupMember": {
      /**
       * String representing the object's type. Always "directory_group_member".
       */
      "object": "directory_group_member";
      /**
       * The directory user ID of the member, as assigned by the directory.
       */
      "id": string;
      /**
       * The ID of the Clerk user this member is linked to. Null until the member has been provisioned into Clerk.
       */
      "user_id": (string) | null;
    };
    /**
     * A mapping from a directory group to an organization role. Members of the group are assigned the role; the lowest-precedence match wins when a user belongs to multiple mapped groups.
     */
    "DirectoryGroupRoleMapping": {
      /**
       * String representing the object's type. Always "directory_group_role_mapping".
       */
      "object": "directory_group_role_mapping";
      /**
       * Unique identifier for the directory group role mapping.
       */
      "id": string;
      /**
       * The ID of the directory this mapping belongs to.
       */
      "directory_id": string;
      /**
       * The legacy name for `directory_id`. Carries the same value.
       */
      "scim_directory_id": string;
      /**
       * The group ID from the identity provider.
       */
      "directory_group_id": string;
      /**
       * The legacy name for `directory_group_id`. Carries the same value.
       */
      "scim_group_id": string;
      /**
       * The display name of the group, as reported by the identity provider.
       */
      "directory_group_display_name": string;
      /**
       * The legacy name for `directory_group_display_name`. Carries the same value.
       */
      "scim_group_display_name": string;
      "role"?: components["schemas"]["Role"];
      /**
       * Mapping precedence, starting at 1. Lower values take priority when a user belongs to multiple mapped groups.
       */
      "precedence": number;
      /**
       * Unix timestamp (milliseconds) of when the mapping was created.
       */
      "created_at": number;
      /**
       * Unix timestamp (milliseconds) of when the mapping was last updated.
       */
      "updated_at": number;
    };
    "DirectoryGroupRoleMappings": Array<components["schemas"]["DirectoryGroupRoleMapping"]>;
  };
  responses: {
    /**
     * Get the JSON Web Key Set
     */
    "WellKnown.JWKS": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["JWKS"];
      };
    };
    /**
     * Success
     */
    "Client.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": Array<components["schemas"]["Client"]>;
      };
    };
    /**
     * Request was not successful
     */
    "ClerkErrors": __Type25;
    /**
     * Authentication invalid
     */
    "AuthenticationInvalid": __Type25;
    /**
     * The endpoint is considered deprecated and is pending removal.
     */
    "DeprecatedEndpoint": __Type25;
    /**
     * Invalid request parameters
     */
    "UnprocessableEntity": __Type25;
    /**
     * Success
     */
    "Client": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Client"];
      };
    };
    /**
     * Resource not found
     */
    "ResourceNotFound": __Type25;
    /**
     * Success
     */
    "Client-2": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Client-2"];
      };
    };
    /**
     * Success
     */
    "EmailAddress": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["EmailAddress"];
      };
    };
    /**
     * Authorization invalid
     */
    "AuthorizationInvalid": __Type25;
    /**
     * Conflict
     */
    "Conflict": __Type25;
    /**
     * Deleted Object
     */
    "DeletedObject": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["DeletedObject"];
      };
    };
    /**
     * The verification. After prepare_verification it is pending (unverified);
     * after attempt_verification its status reflects the attempt outcome.
     */
    "_VerificationResponse": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          /**
           * The type of the verification object.
           */
          "object"?: string;
          /**
           * The ID of the verification. Pass this to attempt_verification.
           */
          "id"?: string;
          /**
           * The status of the verification (unverified, verified, expired, or failed).
           */
          "status"?: string;
          /**
           * The verification strategy (email_code or phone_code).
           */
          "strategy"?: string;
          /**
           * The number of attempts made against this verification.
           */
          "attempts"?: (number) | null;
          /**
           * Unix timestamp (milliseconds) at which the code expires.
           */
          "expire_at"?: (number) | null;
          /**
           * The channel the code was sent over (phone numbers only).
           */
          "channel"?: (string) | null;
        };
      };
    };
    /**
     * Success
     */
    "PhoneNumber": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["PhoneNumber"];
      };
    };
    /**
     * Success
     */
    "Session.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": Array<components["schemas"]["Session"]>;
      };
    };
    /**
     * Success
     */
    "Session": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Session"];
      };
    };
    /**
     * Payment required
     */
    "PaymentRequired": __Type25;
    /**
     * Success
     */
    "Session.Refresh": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SessionRefresh"];
      };
    };
    /**
     * Success
     */
    "Reverification": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Reverification"];
      };
    };
    /**
     * Success
     */
    "Template.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": Array<components["schemas"]["Template"]>;
      };
    };
    /**
     * Success
     */
    "Template": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Template"];
      };
    };
    /**
     * Locked
     */
    "Locked": __Type25;
    /**
     * Too many requests
     */
    "TooManyRequests": __Type25;
    /**
     * Success
     */
    "User.ListOrCursorPage": {
      headers: __ResponseHeaders;
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
      };
    };
    /**
     * Feature not enabled
     */
    "FeatureNotEnabled": __Type25;
    /**
     * Success
     */
    "User": {
      headers: __ResponseHeaders;
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
      };
    };
    /**
     * Success
     */
    "User.Count": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["TotalCount"];
      };
    };
    /**
     * Success
     */
    "User.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/5"];
      };
    };
    /**
     * A commerce subscription.
     */
    "CommerceSubscription": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["CommerceSubscription"];
      };
    };
    /**
     * A payer's credit balance.
     */
    "CommerceCreditBalance": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["CommerceCreditBalanceResponse"];
      };
    };
    /**
     * A credit ledger entry.
     */
    "CommerceCreditLedger": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["CommerceCreditLedgerResponse"];
      };
    };
    /**
     * Success
     */
    "OAuthAccessToken": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OAuthAccessToken"];
      };
    };
    /**
     * A list of organization memberships
     */
    "OrganizationMemberships": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OrganizationMemberships"];
      };
    };
    /**
     * A list of organization invitations with public organization data
     */
    "OrganizationInvitationsWithPublicOrganizationData": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OrganizationInvitationsWithPublicOrganizationData"];
      };
    };
    /**
     * Success
     */
    "TrustedDevice.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "data": Array<components["schemas"]["TrustedDevice"]>;
          /**
           * Total number of trusted devices
           */
          "total_count": number;
        };
      };
    };
    /**
     * Success
     */
    "TrustedDevice": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["TrustedDevice"];
      };
    };
    /**
     * Success
     */
    "BiometricCredential.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "data": Array<components["schemas"]["BiometricCredential"]>;
          /**
           * Total number of biometric credentials
           */
          "total_count": number;
        };
      };
    };
    /**
     * Success
     */
    "BiometricCredential": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["BiometricCredential"];
      };
    };
    /**
     * List of invitations
     */
    "Invitation.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": Array<components["schemas"]["Invitation"]>;
      };
    };
    /**
     * Success
     */
    "Invitation": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Invitation"];
      };
    };
    /**
     * Success
     */
    "Invitation.Revoked": {
      headers: __ResponseHeaders;
      content: {
        "application/json": (components["schemas"]["Invitation"]) & ({
          "revoked"?: true;
          "status"?: "revoked";
        });
      };
    };
    /**
     * Success
     */
    "AllowlistIdentifier.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": Array<components["schemas"]["AllowlistIdentifier"]>;
      };
    };
    /**
     * Success
     */
    "AllowlistIdentifier": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["AllowlistIdentifier"];
      };
    };
    /**
     * Success
     */
    "BlocklistIdentifier.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["BlocklistIdentifiers"];
      };
    };
    /**
     * Success
     */
    "BlocklistIdentifier": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["BlocklistIdentifier"];
      };
    };
    /**
     * InstanceSettings Server API
     */
    "InstanceSettings": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          /**
           * String representing the object's type. Objects of the same type share the same value.
           */
          "object"?: "instance_settings";
          "id"?: string;
          "restricted_to_allowlist"?: boolean;
          "from_email_address"?: string;
          "progressive_sign_up"?: boolean;
          /**
           * Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.
           * 
           * @deprecated
           */
          "enhanced_email_deliverability"?: boolean;
        };
      };
    };
    /**
     * Success
     */
    "ActorToken": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["ActorToken"];
      };
    };
    /**
     * A list of domains
     */
    "Domains": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Domains"];
      };
    };
    /**
     * A domain
     */
    "Domain": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Domain"];
      };
    };
    /**
     * Success
     */
    "Instance": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Instance"];
      };
    };
    /**
     * Success
     */
    "InstanceRestrictions": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["InstanceRestrictions"];
      };
    };
    /**
     * Success
     */
    "InstanceProtect": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["InstanceProtect"];
      };
    };
    /**
     * Success
     */
    "InstanceCommunication": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["InstanceCommunication"];
      };
    };
    /**
     * Success
     */
    "InstanceOAuthApplicationSettings": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OAuthApplicationSettings"];
      };
    };
    /**
     * Success
     */
    "OrganizationSettings": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OrganizationSettings"];
      };
    };
    /**
     * Response that contains a temporary Svix URL to access management dashboard
     */
    "SvixURL": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SvixURL"];
      };
    };
    /**
     * List of JWT templates
     */
    "JWTTemplate.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": Array<components["schemas"]["JWTTemplate"]>;
      };
    };
    /**
     * Success
     */
    "JWTTemplate": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["JWTTemplate"];
      };
    };
    /**
     * Success
     */
    "Machine.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/7"];
      };
    };
    /**
     * Success
     */
    "Machine.Created": {
      headers: __ResponseHeaders;
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/16"];
      };
    };
    /**
     * Success
     */
    "Machine": {
      headers: __ResponseHeaders;
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/18"];
      };
    };
    /**
     * Success
     */
    "Machine.Deleted": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          /**
           * String representing the object's type.
           */
          "object": "machine";
          /**
           * The ID of the deleted machine
           */
          "id": string;
          /**
           * Whether the machine was successfully deleted
           */
          "deleted": true;
        };
      };
    };
    /**
     * Success
     */
    "Machine.SecretKey": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          /**
           * String representing the object's type.
           */
          "object": "machine_secret_key";
          /**
           * The secret key for the machine.
           */
          readonly "secret": string;
        };
      };
    };
    /**
     * Machine scope created successfully for a machine
     */
    "MachineScope": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["MachineScope"];
      };
    };
    /**
     * Machine scope deleted successfully for a machine
     */
    "MachineScope.Deleted": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          /**
           * String representing the object's type.
           */
          "object": "machine_scope";
          /**
           * The ID of the machine that had access to the target machine
           */
          "from_machine_id": string;
          /**
           * The ID of the machine that was being accessed
           */
          "to_machine_id": string;
          /**
           * Whether the machine scope was successfully deleted
           */
          "deleted": true;
        };
      };
    };
    /**
     * A list of organizations
     */
    "Organizations": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Organizations"];
      };
    };
    /**
     * An organization
     */
    "Organization": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Organization"];
      };
    };
    /**
     * An organization with a logo URL.
     */
    "OrganizationWithLogo": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OrganizationWithLogo"];
      };
    };
    /**
     * A list of organization invitations
     */
    "OrganizationInvitations": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OrganizationInvitations"];
      };
    };
    /**
     * An organization invitation
     */
    "OrganizationInvitation": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OrganizationInvitation"];
      };
    };
    /**
     * Success
     */
    "Roles": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Roles"];
      };
    };
    /**
     * Success
     */
    "Role": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Role"];
      };
    };
    /**
     * Success
     */
    "OrganizationMembership": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OrganizationMembership"];
      };
    };
    /**
     * A list of organization domains
     */
    "OrganizationDomains": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OrganizationDomains"];
      };
    };
    /**
     * An organization domain
     */
    "OrganizationDomain": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OrganizationDomain"];
      };
    };
    /**
     * Health check information about a domain's proxy configuration validation attempt.
     */
    "ProxyCheck": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["ProxyCheck"];
      };
    };
    /**
     * List of Redirect URLs
     */
    "RedirectURL.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": Array<components["schemas"]["RedirectURL"]>;
      };
    };
    /**
     * Success
     */
    "RedirectURL": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["RedirectURL"];
      };
    };
    /**
     * Success
     */
    "SignInToken": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SignInToken"];
      };
    };
    /**
     * Success
     */
    "SignUp": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SignUp"];
      };
    };
    /**
     * A list of OAuth applications
     */
    "OAuthApplications": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OAuthApplications"];
      };
    };
    /**
     * An OAuth application with client secret
     */
    "OAuthApplicationWithSecret": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OAuthApplicationWithSecret"];
      };
    };
    /**
     * An OAuth application
     */
    "OAuthApplication": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["OAuthApplication"];
      };
    };
    /**
     * A list of SAML Connections
     */
    "SAMLConnections": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SAMLConnections"];
      };
    };
    /**
     * A SAML Connection
     */
    "SAMLConnection": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SAMLConnection"];
      };
    };
    /**
     * A list of enterprise connections
     */
    "EnterpriseConnections": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["EnterpriseConnections"];
      };
    };
    /**
     * An enterprise connection
     */
    "EnterpriseConnection": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["EnterpriseConnection"];
      };
    };
    /**
     * A list of enterprise connection test runs
     */
    "EnterpriseConnectionTestRuns": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["EnterpriseConnectionTestRuns"];
      };
    };
    /**
     * A URL to initiate an enterprise connection test run
     */
    "EnterpriseConnectionTestRun": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["EnterpriseConnectionTestRunResponse"];
      };
    };
    /**
     * The instance's SSO bypass allowlist, deduplicated by user
     */
    "SSOBypassAllowlistUsers": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SSOBypassAllowlistUsers"];
      };
    };
    /**
     * An SSO bypass allowlist entry
     */
    "SSOBypassAllowlistUser": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SSOBypassAllowlistUser"];
      };
    };
    /**
     * A Testing Token
     */
    "TestingToken": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["TestingToken"];
      };
    };
    /**
     * Success
     */
    "AgentTask": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["AgentTask"];
      };
    };
    /**
     * List of waitlist entries
     */
    "WaitlistEntries": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "data": Array<components["schemas"]["WaitlistEntry"]>;
          /**
           * Total number of waitlist entries
           */
          "total_count": number;
        };
      };
    };
    /**
     * A Waitlist Entry
     */
    "WaitlistEntry": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["WaitlistEntry"];
      };
    };
    /**
     * Array of waitlist entries
     */
    "WaitlistEntry.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": Array<components["schemas"]["WaitlistEntry"]>;
      };
    };
    /**
     * A list of commerce plans.
     */
    "CommercePlan.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["PaginatedCommercePlanResponse"];
      };
    };
    /**
     * A list of billing prices.
     */
    "BillingPrice.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["PaginatedBillingPriceResponse"];
      };
    };
    /**
     * A billing price.
     */
    "BillingPrice": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["BillingPriceResponse"];
      };
    };
    /**
     * A list of commerce subscription items.
     */
    "CommerceSubscriptionItem.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["PaginatedCommerceSubscriptionItemResponse"];
      };
    };
    /**
     * A commerce subscription item.
     */
    "CommerceSubscriptionItem": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["CommerceSubscriptionItem"];
      };
    };
    /**
     * A commerce subscription item.
     */
    "CommerceSubscriptionItem-2": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["CommerceSubscriptionItem-2"];
      };
    };
    /**
     * A commerce price transition.
     */
    "CommercePriceTransition": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["CommercePriceTransitionResponse"];
      };
    };
    /**
     * A commerce discount redemption.
     */
    "CommerceDiscountRedemption": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["CommerceDiscountRedemptionResponse"];
      };
    };
    /**
     * A list of billing statements.
     */
    "BillingStatement.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["PaginatedBillingStatementResponse"];
      };
    };
    /**
     * A billing statement.
     */
    "BillingStatement": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["BillingStatement"];
      };
    };
    /**
     * A list of billing payment attempts.
     */
    "BillingPaymentAttempt.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["PaginatedBillingPaymentAttemptResponse"];
      };
    };
    /**
     * Success
     */
    "Permissions": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Permissions"];
      };
    };
    /**
     * Success
     */
    "Permission": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Permission"];
      };
    };
    /**
     * Success
     */
    "RoleSets": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["RoleSets"];
      };
    };
    /**
     * Success
     */
    "RoleSet": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["RoleSet"];
      };
    };
    /**
     * A list of log entries with cursor-based pagination.
     */
    "Log.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          /**
           * The log entries. In the grouped view (the default), each
           * item is either an event group or a log entry outside any
           * group, told apart by `object`. With `view=flat`, every item
           * is a log entry.
           */
          "data": Array<((__Discriminated<components["schemas"]["Log"], "object", "log">) | components["schemas"]["LogGroup"])>;
          /**
           * Cursor information for pagination.
           */
          "cursor"?: {
            /**
             * Cursor to fetch the next page of results.
             */
            "starting_after"?: (string) | null;
            /**
             * Cursor to fetch the previous page of results.
             */
            "ending_before"?: (string) | null;
            /**
             * Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.
             */
            "has_next_page"?: boolean;
            /**
             * Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.
             */
            "next_page_status"?: "true" | "false" | "unknown";
            /**
             * When true, next_page_status is "false" because event_time_after was clamped to the plan's retention floor. Extending event_time_after further back will not yield additional results.
             */
            "retention_limit_reached"?: boolean;
            /**
             * The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.
             */
            "retention_days"?: number;
            /**
             * The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.
             * 
             * Compare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.
             */
            "retention_floor"?: number;
            /**
             * Lower bound of the time range this page was actually read from, in Unix milliseconds.
             * 
             * A request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.
             * 
             * Never earlier than `event_time_after`, or than the plan's retention floor when that is later.
             */
            "searched_from"?: number;
            /**
             * Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.
             * 
             * On a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.
             */
            "searched_to"?: number;
          };
        };
      };
    };
    /**
     * The payload schema of a log event type.
     */
    "Log.Schema": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["LogSchema"];
      };
    };
    /**
     * Every log event type the instance can see, with its payload schema.
     */
    "Log.TypeList": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["LogSchemaList"];
      };
    };
    /**
     * A single log entry with full payload.
     */
    "Log.Read": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["LogWithPayload"];
      };
    };
    /**
     * A list of directories
     */
    "SCIMDirectory.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "data": components["schemas"]["SCIMDirectories"];
          /**
           * Total number of directories.
           */
          "total_count": number;
        };
      };
    };
    /**
     * A directory
     */
    "SCIMDirectory": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SCIMDirectory"];
      };
    };
    /**
     * A list of SCIM group role mappings, ordered by precedence.
     */
    "SCIMGroupRoleMapping.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "data": components["schemas"]["SCIMGroupRoleMappings"];
          /**
           * Total number of SCIM group role mappings in the directory.
           */
          "total_count": number;
        };
      };
    };
    /**
     * A SCIM group role mapping
     */
    "SCIMGroupRoleMapping": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["SCIMGroupRoleMapping"];
      };
    };
    /**
     * A SCIM group role mapping was deleted.
     */
    "SCIMGroupRoleMapping.Deleted": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          /**
           * String representing the object's type.
           */
          "object": "scim_group_role_mapping";
          /**
           * The ID of the deleted SCIM group role mapping.
           */
          "id": string;
          /**
           * Whether the SCIM group role mapping was successfully deleted.
           */
          "deleted": true;
        };
      };
    };
    /**
     * A list of directories
     */
    "Directory.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "data": components["schemas"]["Directories"];
          /**
           * Total number of directories.
           */
          "total_count": number;
        };
      };
    };
    /**
     * A directory
     */
    "Directory": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Directory"];
      };
    };
    /**
     * A cursor-paginated list of groups for a directory.
     */
    "DirectoryGroup.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "data": Array<components["schemas"]["DirectoryGroup"]>;
          /**
           * Cursor information for pagination.
           */
          "cursor": __Type87;
        };
      };
    };
    /**
     * A group reported by the identity provider for a directory.
     */
    "DirectoryGroup": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["DirectoryGroup"];
      };
    };
    /**
     * A cursor-paginated list of the members of a group.
     */
    "DirectoryGroupMember.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "data": Array<components["schemas"]["DirectoryGroupMember"]>;
          /**
           * Cursor information for pagination.
           */
          "cursor": __Type87;
        };
      };
    };
    /**
     * A list of directory group role mappings, ordered by precedence.
     */
    "DirectoryGroupRoleMapping.List": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "data": components["schemas"]["DirectoryGroupRoleMappings"];
          /**
           * Total number of directory group role mappings in the directory.
           */
          "total_count": number;
        };
      };
    };
    /**
     * A directory group role mapping
     */
    "DirectoryGroupRoleMapping": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["DirectoryGroupRoleMapping"];
      };
    };
    /**
     * A directory group role mapping was deleted.
     */
    "DirectoryGroupRoleMapping.Deleted": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          /**
           * String representing the object's type.
           */
          "object": "directory_group_role_mapping";
          /**
           * The ID of the deleted directory group role mapping.
           */
          "id": string;
          /**
           * Whether the directory group role mapping was successfully deleted.
           */
          "deleted": true;
        };
      };
    };
  };
  parameters: {
    /**
     * Whether to paginate the results.
     * If true, the results will be paginated.
     * If false, the results will not be paginated.
     */
    "Paginated": boolean;
    /**
     * Applies a limit to the number of results returned.
     * Can be used for paginating the results together with `offset`.
     */
    "LimitParameter": number;
    /**
     * Skip the first `offset` results when paginating.
     * Needs to be an integer greater or equal to zero.
     * To be used in conjunction with `limit`.
     */
    "OffsetParameter": number;
  };
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/public/interstitial": {
    parameters: __EmptyParameters;
    /**
     * Returns the markup for the interstitial page
     * The Clerk interstitial endpoint serves an html page that loads clerk.js in order to check the user's authentication state.
     * It is used by Clerk SDKs when the user's authentication state cannot be immediately determined.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Please use `frontend_api` instead
           * @deprecated
           */
          "frontendApi"?: string;
          /**
           * The Frontend API key of your instance
           */
          "frontend_api"?: string;
          /**
           * The publishable key of your instance
           */
          "publishable_key"?: string;
          /**
           * The proxy URL of your instance
           */
          "proxy_url"?: string;
          /**
           * The domain of your instance
           */
          "domain"?: string;
          /**
           * The sign in URL of your instance
           */
          "sign_in_url"?: string;
          /**
           * Whether to use the domain for the script URL
           */
          "use_domain_for_script"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * The interstitial page markup
         */
        200: __Type39;
        /**
         * A required query parameter is missing
         */
        400: __Type39;
        /**
         * An infinite redirect loop was detected
         */
        500: __Type39;
      };
    };
  };
  "/jwks": {
    parameters: __EmptyParameters;
    /**
     * Retrieve the JSON Web Key Set of the instance
     * Retrieve the JSON Web Key Set of the instance
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["WellKnown.JWKS"];
      };
    };
  };
  "/clients": {
    parameters: __EmptyParameters;
    /**
     * List all clients
     * Returns a list of all clients. The clients are returned sorted by creation date,
     * with the newest clients appearing first.
     * Warning: the endpoint is being deprecated and will be removed in future versions.
     * @deprecated
     */
    get: {
      parameters: __Type30;
      responses: {
        200: components["responses"]["Client.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        410: components["responses"]["DeprecatedEndpoint"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/clients/verify": {
    parameters: __EmptyParameters;
    /**
     * Verify a client
     * Verifies the client in the provided token
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * A JWT that represents the active client.
             */
            "token": string;
          };
        };
      };
      responses: __Type86;
    };
  };
  "/clients/{client_id}": {
    parameters: __EmptyParameters;
    /**
     * Get a client
     * Returns the details of a client.
     */
    get: {
      parameters: {
        path: {
          /**
           * Client ID.
           */
          "client_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type86;
    };
  };
  "/clients/{client_id}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revoke a client
     * Permanently revokes a client in a development or production instance, including its active and pending sessions and its linked development browser tokens. Other clients are unaffected. Repeating the request is safe.
     * Returns the client with a non-null revoked_at timestamp and no current sessions. Revoked development browser tokens receive dev_browser_unauthenticated on authenticated Frontend API routes. Previously issued session JWTs remain valid until their expiration.
     * To sign in again, the browser must initialize a new client. Unlike Frontend API DELETE /client, this operation requires a backend credential and the target client ID, not the affected browser's cookies.
     */
    post: {
      parameters: {
        path: {
          "client_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Client-2"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/email_addresses": {
    parameters: __EmptyParameters;
    /**
     * Create an email address
     * Create a new email address
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/19"];
        };
      };
      responses: {
        200: components["responses"]["EmailAddress"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/email_addresses/{email_address_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve an email address
     * Returns the details of an email address.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the email address to retrieve
           */
          "email_address_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["EmailAddress"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Delete an email address
     * Delete the email address with the given ID
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the email address to delete
           */
          "email_address_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
      };
    };
    /**
     * Update an email address
     * Updates an email address.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the email address to update
           */
          "email_address_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/20"];
        };
      };
      responses: {
        200: components["responses"]["EmailAddress"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
      };
    };
  };
  "/email_addresses/{email_address_id}/prepare_verification": {
    parameters: __EmptyParameters;
    /**
     * Send a verification code to an email address
     * Sends a one-time code to the given email address so that a backend can
     * verify the user controls it (for example, in a custom, backend-driven
     * sign-in flow). The code is tracked on its own verification; confirm it
     * with attempt_verification.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the email address to send the verification code to
           */
          "email_address_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type84;
    };
  };
  "/email_addresses/{email_address_id}/attempt_verification": {
    parameters: __EmptyParameters;
    /**
     * Verify a code sent to an email address
     * Checks a one-time code against the verification identified by
     * verification_id, and returns the verification with its updated status
     * (`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a
     * backend driving its own frontend can react on every attempt — an incorrect
     * or expired code is reported through the status, not as an error. Resubmitting
     * a verification whose code was already accepted is rejected with a
     * `verification_already_verified` error. If the code
     * is correct and the email address is not already verified, it is also marked
     * as verified as a side effect (just as it would be in a frontend verification
     * flow); an already verified email address is left unchanged. It never creates
     * a session; to sign the user in afterwards, mint a sign-in token.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the email address whose code is being verified
           */
          "email_address_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/21"];
        };
      };
      responses: {
        200: components["responses"]["_VerificationResponse"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/email_address": {
    parameters: __EmptyParameters;
    /**
     * Replace a user's email address
     * Replaces all of the user's email addresses with a single primary email address.
     * By default the new email address is created verified, with the admin verification strategy.
     * When `identification_status` is `reserved` it is created reserved instead: unverified but usable
     * for sign-in and locked so no other user can claim it. When it is `unverified` the address is
     * neither usable for sign-in nor locked. Any existing email addresses are deleted.
     * If an existing email address is linked to a connected account, the request is rejected; remove
     * the connected account first.
     * 
     * **Warning:** `identification_status: unverified` can lock the user out of their account. An
     * unverified email address cannot be used to sign in, so if the user has no other verified or
     * reserved identifier, deleting their existing email addresses leaves them unable to
     * authenticate — and unable to verify the new address, since that requires signing in. Recovery
     * then requires another admin API call.
     */
    put: {
      parameters: {
        path: {
          /**
           * The ID of the user whose email address to replace
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/22"];
        };
      };
      responses: {
        200: components["responses"]["EmailAddress"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/phone_numbers": {
    parameters: __EmptyParameters;
    /**
     * Create a phone number
     * Create a new phone number
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The ID representing the user
             */
            "user_id": string;
            /**
             * The new phone number. Must adhere to the E.164 standard for phone number format.
             */
            "phone_number": string;
            /**
             * When created, the phone number will be marked as verified.
             */
            "verified"?: (boolean) | null;
            /**
             * Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.
             */
            "primary"?: (boolean) | null;
            /**
             * Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.
             * If there are no other reserved second factors, the phone number will be set as the default second factor.
             */
            "reserved_for_second_factor"?: (boolean) | null;
          };
        };
      };
      responses: __Type83;
    };
  };
  "/phone_numbers/{phone_number_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a phone number
     * Returns the details of a phone number
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the phone number to retrieve
           */
          "phone_number_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type85;
    };
    /**
     * Delete a phone number
     * Delete the phone number with the given ID
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the phone number to delete
           */
          "phone_number_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a phone number
     * Updates a phone number
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the phone number to update
           */
          "phone_number_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The phone number will be marked as verified.
             */
            "verified"?: (boolean) | null;
            /**
             * Set this phone number as the primary phone number for the user.
             */
            "primary"?: (boolean) | null;
            /**
             * Set this phone number as reserved for multi-factor authentication.
             * The phone number must also be verified.
             * If there are no other reserved second factors, the phone number will be set as the default second factor.
             */
            "reserved_for_second_factor"?: (boolean) | null;
          };
        };
      };
      responses: __Type85;
    };
  };
  "/phone_numbers/{phone_number_id}/prepare_verification": {
    parameters: __EmptyParameters;
    /**
     * Send a verification code to a phone number
     * Sends a one-time code to the given phone number so that a backend can
     * verify the user controls it (for example, in a custom, backend-driven
     * sign-in flow). The code is tracked on its own verification; confirm it
     * with attempt_verification.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the phone number to send the verification code to
           */
          "phone_number_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type84;
    };
  };
  "/phone_numbers/{phone_number_id}/attempt_verification": {
    parameters: __EmptyParameters;
    /**
     * Verify a code sent to a phone number
     * Checks a one-time code against the verification identified by
     * verification_id, and returns the verification with its updated status
     * (`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a
     * backend driving its own frontend can react on every attempt — an incorrect
     * or expired code is reported through the status, not as an error. Resubmitting
     * a verification whose code was already accepted is rejected with a
     * `verification_already_verified` error. If the code for this verification
     * could not be sent (the SMS provider refused or failed the send after
     * prepare_verification had returned), the attempt is rejected with a
     * `verification_code_not_sent` error and no attempt is counted; call
     * prepare_verification again to send a new code. If too many codes have been
     * checked for this phone number recently, the attempt is rejected with a
     * `verification_code_too_many_attempts` error and no attempt is counted; the
     * limit is per phone number, so wait for the `Retry-After` period rather than
     * sending a new code. If the code
     * is correct and the phone number is not already verified, it is also marked
     * as verified as a side effect (just as it would be in a frontend verification
     * flow); an already verified phone number is left unchanged. It never creates
     * a session; to sign the user in afterwards, mint a sign-in token.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the phone number whose code is being verified
           */
          "phone_number_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/23"];
        };
      };
      responses: {
        200: components["responses"]["_VerificationResponse"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["ClerkErrors"];
        429: components["responses"]["ClerkErrors"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/phone_number": {
    parameters: __EmptyParameters;
    /**
     * Replace a user's phone number
     * Replaces all of the user's phone numbers with a single primary phone number.
     * By default the new phone number is created verified, with the admin verification strategy.
     * When `identification_status` is `reserved` it is created reserved instead: unverified but usable
     * for sign-in and locked so no other user can claim it. When it is `unverified` the phone number is
     * neither usable for sign-in nor locked. The new phone number is never reserved for
     * second factor. Any existing phone numbers are deleted; replacing a phone number that is reserved
     * for second factor disables the user's MFA.
     * 
     * **Warning:** `identification_status: unverified` can lock the user out of their account. An
     * unverified phone number cannot be used to sign in, so if the user has no other verified or
     * reserved identifier, deleting their existing phone numbers leaves them unable to authenticate —
     * and unable to verify the new number, since that requires signing in. Recovery then requires
     * another admin API call.
     */
    put: {
      parameters: {
        path: {
          /**
           * The ID of the user whose phone number to replace
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/24"];
        };
      };
      responses: __Type83;
    };
  };
  "/sessions": {
    parameters: __EmptyParameters;
    /**
     * List all sessions
     * Returns a list of sessions matching the provided criteria.
     * The sessions are returned sorted by creation date, with the newest sessions appearing first.
     * 
     * Note: This endpoint does not return all sessions that have ever existed. Old and inactive sessions are periodically cleaned up and will not be included in the results.
     * 
     * **Deprecation Notice (2024-01-01):** All parameters were initially considered optional, however
     * moving forward at least one of `client_id` or `user_id` parameters should be provided.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * List sessions for the given client
           */
          "client_id"?: string;
          /**
           * List sessions for the given user
           */
          "user_id"?: string;
          /**
           * Filter sessions by the provided status
           */
          "status"?: "abandoned" | "active" | "ended" | "expired" | "removed" | "replaced" | "revoked";
          /**
           * Whether to paginate the results.
           * If true, the results will be paginated.
           * If false, the results will not be paginated.
           */
          "paginated"?: boolean;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Session.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create a new active session
     * Create a new active session for the provided user ID.
     * 
     * **This operation is intended only for use in testing, and is not available for production instances.** If you are looking to generate a user session from the backend,
     * we recommend using the [Sign-in Tokens](https://clerk.com/docs/reference/backend-api/tag/Sign-in-Tokens#operation/CreateSignInToken) resource instead.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The ID representing the user
             */
            "user_id": string;
            /**
             * The ID of the organization to set as active for this session
             */
            "active_organization_id"?: string;
          };
        };
      };
      responses: {
        200: components["responses"]["Session"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ClerkErrors"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/sessions/{session_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a session
     * Retrieve the details of a session
     */
    get: {
      parameters: __Type82;
      responses: {
        200: components["responses"]["Session"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a session
     * Changes when a session expires. Use this to give one session a longer or shorter lifetime than the one configured for your instance, for example to keep a user signed in on a device they chose to remember.
     * 
     * `expire_at` can exceed the instance's session lifetime. The change applies only to this session, so new sign-ins still start from the instance's session lifetime. If `expire_at` is later than the session's `abandon_at`, `abandon_at` moves to the same time. The inactivity timeout, if your instance has one, still applies.
     * 
     * Only active and pending sessions can be updated. Expired, revoked, and other ended sessions can't be revived, and sessions with an actor, such as impersonation and agent sessions, can't be updated. To end a session immediately, revoke it instead.
     * 
     * Take the session ID from the `sid` claim of a verified session token. Never take it from an unverified client request, or a user could change another user's session.
     * 
     * Requires a plan that includes custom session duration.
     */
    patch: {
      parameters: __Type82;
      requestBody: {
        content: {
          "application/json": {
            /**
             * When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).
             * Must be at least 5 minutes and at most 10 years from now.
             */
            "expire_at": string;
          };
        };
      };
      responses: {
        200: components["responses"]["Session"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        402: components["responses"]["PaymentRequired"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/sessions/{session_id}/refresh": {
    parameters: __EmptyParameters;
    /**
     * Refresh a session
     * Refreshes a session by creating a new session token. A 401 is returned when there
     * are validation errors, which signals the SDKs to fall back to the handshake flow.
     */
    post: {
      parameters: __Type82;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/25"];
        };
      };
      responses: {
        200: components["responses"]["Session.Refresh"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
      };
    };
  };
  "/sessions/{session_id}/reverifications/{reverification_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a reverification
     * Retrieve a reverification scoped to a session. A resource server can use this to validate a reverification id it received from its client: confirm it is real, scoped to the expected session, completed, and how fresh each factor is. Single-use / replay detection is the caller's responsibility (the id is stable, so the caller dedups consumed ids).
     * 
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the session the reverification belongs to
           */
          "session_id": string;
          /**
           * The ID of the reverification
           */
          "reverification_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Reverification"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/sessions/{session_id}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revoke a session
     * Sets the status of a session as "revoked", which is an unauthenticated state.
     * In multi-session mode, a revoked session will still be returned along with its client object, however the user will need to sign in again.
     */
    post: {
      parameters: __Type82;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/26"];
        };
      };
      responses: {
        200: components["responses"]["Session"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/sessions/{session_id}/tokens": {
    parameters: __EmptyParameters;
    /**
     * Create a session token
     * Creates a session JSON Web Token (JWT) based on a session.
     */
    post: {
      parameters: __Type82;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * Use this parameter to override the default session token lifetime.
             */
            "expires_in_seconds"?: (number) | null;
          };
        };
      };
      responses: __Type80;
    };
  };
  "/sessions/{session_id}/tokens/{template_name}": {
    parameters: __EmptyParameters;
    /**
     * Create a session token from a JWT template
     * Creates a JSON Web Token (JWT) based on a session and a JWT Template name defined for your instance
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the session
           */
          "session_id": string;
          /**
           * The name of the JWT template defined in your instance (e.g. `custom_hasura`).
           */
          "template_name": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * Use this parameter to override the JWT lifetime.
             */
            "expires_in_seconds"?: (number) | null;
          };
        };
      };
      responses: __Type80;
    };
  };
  "/templates/{template_type}": {
    parameters: __EmptyParameters;
    /**
     * List all templates
     * Returns a list of all templates.
     * The templates are returned sorted by position.
     * @deprecated
     */
    get: {
      parameters: {
        path: {
          /**
           * The type of templates to list (email or SMS)
           */
          "template_type": "email" | "sms";
        };
        query?: __Type29;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Template.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/templates/{template_type}/{slug}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a template
     * Returns the details of a template
     * @deprecated
     */
    get: {
      parameters: {
        path: {
          /**
           * The type of templates to retrieve (email or SMS)
           */
          "template_type": "email" | "sms";
          /**
           * The slug (i.e. machine-friendly name) of the template to retrieve
           */
          "slug": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Template"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a template for a given type and slug
     * Updates the existing template of the given type and slug
     * @deprecated
     */
    put: {
      parameters: {
        path: {
          /**
           * The type of template to update
           */
          "template_type": "email" | "sms";
          /**
           * The slug of the template to update
           */
          "slug": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The user-friendly name of the template
             */
            "name"?: string;
            /**
             * The email subject.
             * Applicable only to email templates.
             */
            "subject"?: (string) | null;
            /**
             * The editor markup used to generate the body of the template
             */
            "markup"?: (string) | null;
            /**
             * The template body before variable interpolation
             */
            "body"?: string;
            /**
             * Whether Clerk should deliver emails or SMS messages based on the current template
             */
            "delivered_by_clerk"?: (boolean) | null;
            /**
             * The local part of the From email address that will be used for emails.
             * For example, in the address 'hello@example.com', the local part is 'hello'.
             * Applicable only to email templates.
             */
            "from_email_name"?: string;
            /**
             * The local part of the Reply To email address that will be used for emails.
             * For example, in the address 'hello@example.com', the local part is 'hello'.
             * Applicable only to email templates.
             */
            "reply_to_email_name"?: string;
          };
        };
      };
      responses: {
        200: components["responses"]["Template"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        423: components["responses"]["Locked"];
        429: components["responses"]["TooManyRequests"];
      };
    };
  };
  "/templates/{template_type}/{slug}/revert": {
    parameters: __EmptyParameters;
    /**
     * Revert a template
     * Reverts an updated template to its default state
     * @deprecated
     */
    post: {
      parameters: {
        path: {
          /**
           * The type of template to revert
           */
          "template_type": "email" | "sms";
          /**
           * The slug of the template to revert
           */
          "slug": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Template"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        402: components["responses"]["PaymentRequired"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/templates/{template_type}/{slug}/preview": {
    parameters: __EmptyParameters;
    /**
     * Preview changes to a template
     * Returns a preview of a template for a given template_type, slug and body
     * @deprecated
     */
    post: {
      parameters: {
        path: {
          /**
           * The type of template to preview
           */
          "template_type": string;
          /**
           * The slug of the template to preview
           */
          "slug": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The email subject.
             * Applicable only to email templates.
             */
            "subject"?: (string) | null;
            /**
             * The template body before variable interpolation
             */
            "body"?: string;
            /**
             * The local part of the From email address that will be used for emails.
             * For example, in the address 'hello@example.com', the local part is 'hello'.
             * Applicable only to email templates.
             */
            "from_email_name"?: string;
            /**
             * The local part of the Reply To email address that will be used for emails.
             * For example, in the address 'hello@example.com', the local part is 'hello'.
             * Applicable only to email templates.
             */
            "reply_to_email_name"?: string;
          };
        };
      };
      responses: {
        /**
         * OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": Record<string, unknown>;
          };
        };
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/templates/{template_type}/{slug}/toggle_delivery": {
    parameters: __EmptyParameters;
    /**
     * Toggle the delivery by Clerk for a template of a given type and slug
     * Toggles the delivery by Clerk for a template of a given type and slug.
     * If disabled, Clerk will not deliver the resulting email or SMS.
     * The app developer will need to listen to the `email.created` or `sms.created` webhooks in order to handle delivery themselves.
     * @deprecated
     */
    post: {
      parameters: {
        path: {
          /**
           * The type of template to toggle delivery for
           */
          "template_type": "email" | "sms";
          /**
           * The slug of the template for which to toggle delivery
           */
          "slug": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * Whether Clerk should deliver emails or SMS messages based on the current template
             */
            "delivered_by_clerk"?: boolean;
          };
        };
      };
      responses: {
        200: components["responses"]["Template"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        423: components["responses"]["Locked"];
        429: components["responses"]["TooManyRequests"];
      };
    };
  };
  "/users": {
    parameters: __EmptyParameters;
    /**
     * List all users
     * Returns a list of all users.
     * The users are returned sorted by creation date, with the newest users appearing first.
     * 
     * To walk more than a few pages, paginate with `starting_after` rather than `offset`.
     * A cursor page costs the same no matter how far into the list it sits, while a large `offset`
     * has to walk and discard every row before it, so it gets progressively slower and eventually
     * times out. Cursor pagination requires the `created_at` ordering, which is the default.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Returns users with the specified email addresses.
           * Accepts up to 100 email addresses.
           * Any email addresses not found are ignored.
           */
          "email_address"?: Array<string>;
          /**
           * Returns users with the specified phone numbers.
           * Accepts up to 100 phone numbers.
           * Any phone numbers not found are ignored.
           */
          "phone_number"?: Array<string>;
          /**
           * Returns users with the specified external IDs.
           * For each external ID, the `+` and `-` can be
           * prepended to the ID, which denote whether the
           * respective external ID should be included or
           * excluded from the result set.
           * Accepts up to 100 external IDs.
           * Any external IDs not found are ignored.
           */
          "external_id"?: Array<string>;
          /**
           * Returns users with the specified usernames.
           * Accepts up to 100 usernames.
           * Any usernames not found are ignored.
           */
          "username"?: Array<string>;
          /**
           * Returns users with the specified web3 wallet addresses.
           * Accepts up to 100 web3 wallet addresses.
           * Any web3 wallet addresses not found are ignored.
           */
          "web3_wallet"?: Array<string>;
          /**
           * Returns users with the user IDs specified.
           * For each user ID, the `+` and `-` can be
           * prepended to the ID, which denote whether the
           * respective user ID should be included or
           * excluded from the result set.
           * Accepts up to 100 user IDs.
           * Any user IDs not found are ignored.
           */
          "user_id"?: Array<string>;
          /**
           * Returns users that have memberships to the
           * given organizations.
           * For each organization ID, the `+` and `-` can be
           * prepended to the ID, which denote whether the
           * respective organization should be included or
           * excluded from the result set.
           * Accepts up to 100 organization IDs.
           */
          "organization_id"?: Array<string>;
          /**
           * Returns users that match the given query.
           * For possible matches, we check the email addresses, phone numbers, usernames, web3 wallets, user IDs, first and last names.
           * The query value doesn't need to match the exact value you are looking for, it is capable of partial matches as well.
           */
          "query"?: string;
          /**
           * Returns users with emails that match the given query, via case-insensitive partial match.
           * For example, `email_address_query=ello` will match a user with the email `HELLO@example.com`.
           */
          "email_address_query"?: string;
          /**
           * Returns users with phone numbers that match the given query, via case-insensitive partial match.
           * For example, `phone_number_query=555` will match a user with the phone number `+1555xxxxxxx`.
           */
          "phone_number_query"?: string;
          /**
           * Returns users with usernames that match the given query, via case-insensitive partial match.
           * For example, `username_query=CoolUser` will match a user with the username `SomeCoolUser`.
           */
          "username_query"?: string;
          /**
           * Returns users with names that match the given query, via case-insensitive partial match.
           */
          "name_query"?: string;
          /**
           * Returns users which are either banned (`banned=true`) or not banned (`banned=false`).
           */
          "banned"?: boolean;
          /**
           * Returns users whose last session activity was before the given date (with millisecond precision).
           * Example: use 1700690400000 to retrieve users whose last session activity was before 2023-11-23.
           */
          "last_active_at_before"?: number;
          /**
           * Returns users whose last session activity was after the given date (with millisecond precision).
           * Example: use 1700690400000 to retrieve users whose last session activity was after 2023-11-23.
           */
          "last_active_at_after"?: number;
          /**
           * Returns users that had session activity since the given date.
           * Example: use 1700690400000 to retrieve users that had session activity from 2023-11-23 until the current day.
           * Deprecated in favor of `last_active_at_after`.
           * @deprecated
           */
          "last_active_at_since"?: number;
          /**
           * Returns users who have been created before the given date (with millisecond precision).
           * Example: use 1730160000000 to retrieve users who have been created before 2024-10-29.
           */
          "created_at_before"?: number;
          /**
           * Returns users who have been created after the given date (with millisecond precision).
           * Example: use 1730160000000 to retrieve users who have been created after 2024-10-29.
           */
          "created_at_after"?: number;
          /**
           * Returns users whose last sign-in was before the given date (with millisecond precision).
           * Example: use 1700690400000 to retrieve users whose last sign-in was before 2023-11-23.
           */
          "last_sign_in_at_before"?: number;
          /**
           * Returns users whose last sign-in was after the given date (with millisecond precision).
           * Example: use 1700690400000 to retrieve users whose last sign-in was after 2023-11-23.
           */
          "last_sign_in_at_after"?: number;
          /**
           * Returns users with external accounts for the specified OAuth provider.
           * Must be used in combination with the `provider_user_id` parameter.
           * For example, use `provider=oauth_google&provider_user_id=12345` to retrieve a user with Google provider user ID 12345.
           */
          "provider"?: string;
          /**
           * Returns users with the specified provider user IDs for a specific provider.
           * Must be used in combination with the `provider` parameter.
           * For example, use `provider=oauth_google&provider_user_id=12345` to retrieve a user with Google provider user ID 12345.
           * Accepts up to 100 provider user IDs.
           * Any provider user IDs not found are ignored.
           */
          "provider_user_id"?: Array<string>;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * A cursor for pagination: the `id` of the last user on the previous page. Returns the users that follow it.
           * 
           * **Requires ordering by `created_at`** — that is, `order_by` omitted, or set to `created_at`, `+created_at`
           * or `-created_at`. Any other `order_by` value is rejected with a 422: the other orderings sort by a value
           * that is neither unique per user nor immutable, so a cursor over them would skip or repeat users.
           * 
           * Cannot be combined with a non-zero `offset`, which is also a 422. Keep every other parameter identical
           * across requests, and stop when a page returns fewer than `limit` users.
           */
          "starting_after"?: string;
          /**
           * Allows to return users in a particular order.
           * At the moment, you can order the returned users by their `created_at`,`updated_at`,`email_address`,`web3wallet`,`first_name`,`last_name`,`phone_number`,`username`,`last_active_at`,`last_sign_in_at`.
           * In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.
           * For example, if you want users to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied. We only support one `order_by` parameter, and if multiple `order_by` parameters are provided, we will only keep the first one. For example,
           * if you pass `order_by=username&order_by=created_at`, we will consider only the first `order_by` parameter, which is `username`. The `created_at` parameter will be ignored in this case.
           * Only the `created_at` orderings can be combined with `starting_after` cursor pagination; see that parameter.
           */
          "order_by"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["User.ListOrCursorPage"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["FeatureNotEnabled"];
        422: components["responses"]["UnprocessableEntity"];
        503: components["responses"]["ClerkErrors"];
      };
    };
    /**
     * Create a new user
     * Creates a new user. Your user management settings determine how you should setup your user model.
     * 
     * By default, any email address and phone number created using this method is marked as verified. Use the `email_address_identification_status` and `phone_number_identification_status` arrays to instead create some or all of them as reserved (unverified but usable for sign-in and locked so no other user can claim them).
     * 
     * Note: If you are performing a migration, check out our guide on [zero downtime migrations](https://clerk.com/docs/deployments/migrate-overview).
     * 
     * The following rate limit rules apply to this endpoint: 1000 requests per 10 seconds for production instances and 100 requests per 10 seconds for development instances
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The ID of the user as used in your external systems or your previous authentication solution.
             * Must be unique across your instance.
             */
            "external_id"?: (string) | null;
            /**
             * The first name to assign to the user
             */
            "first_name"?: (string) | null;
            /**
             * The last name to assign to the user
             */
            "last_name"?: (string) | null;
            /**
             * The locale to assign to the user (e.g., "en-US", "fr-FR")
             */
            "locale"?: (string) | null;
            /**
             * The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.
             */
            "timezone"?: (string) | null;
            /**
             * Email addresses to add to the user.
             * Must be unique across your instance.
             * The first email address will be set as the user's primary email address.
             * Created verified by default; see `email_address_identification_status` to create them reserved.
             */
            "email_address"?: Array<string>;
            /**
             * Controls the status each email address is created with. Runs parallel to
             * `email_address`: when provided, it must contain exactly one item per email
             * address, applied by position. When omitted or empty, every email address is
             * created `verified`. Set an item to `reserved` to create the corresponding
             * email address reserved instead (unverified but usable for sign-in and locked
             * so no other user can claim it).
             */
            "email_address_identification_status"?: Array<"verified" | "reserved">;
            /**
             * Phone numbers to add to the user.
             * Must be unique across your instance.
             * The first phone number will be set as the user's primary phone number.
             * Created verified by default; see `phone_number_identification_status` to create them reserved.
             */
            "phone_number"?: Array<string>;
            /**
             * Controls the status each phone number is created with. Runs parallel to
             * `phone_number`: when provided, it must contain exactly one item per phone
             * number, applied by position. When omitted or empty, every phone number is
             * created `verified`. Set an item to `reserved` to create the corresponding
             * phone number reserved instead (unverified but usable for sign-in and locked
             * so no other user can claim it).
             */
            "phone_number_identification_status"?: Array<"verified" | "reserved">;
            /**
             * Web3 wallets to add to the user.
             * Must be unique across your instance.
             * The first wallet will be set as the user's primary wallet.
             */
            "web3_wallet"?: Array<string>;
            /**
             * The username to give to the user.
             * It must be unique across your instance.
             */
            "username"?: (string) | null;
            /**
             * The plaintext password to give the user.
             * Must be at least 8 characters long, and cannot be in any list of hacked passwords.
             */
            "password"?: (string) | null;
            /**
             * In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.
             * The digests should be generated with one of the supported algorithms.
             * The hashing algorithm can be specified using the `password_hasher` property.
             */
            "password_digest"?: (string) | null;
            "password_hasher"?: components["schemas"]["PasswordHasher"];
            /**
             * When set to `true` all password checks are skipped.
             * It is recommended to use this method only when migrating plaintext passwords to Clerk.
             * Upon migration the user base should be prompted to pick stronger password.
             */
            "skip_password_checks"?: (boolean) | null;
            /**
             * When set to `true`, `password` is not required anymore when creating the user and can be omitted.
             * This is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.
             * Please note that you cannot use this flag if password is the only way for a user to sign into your instance.
             */
            "skip_password_requirement"?: (boolean) | null;
            /**
             * When set to `true`, the instance's restrictions are not applied to this user.
             * Those settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.
             * Use this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.
             */
            "skip_restriction_checks"?: (boolean) | null;
            /**
             * In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.
             * Please note that currently the supported options are:
             * * Period: 30 seconds
             * * Code length: 6 digits
             * * Algorithm: SHA1
             */
            "totp_secret"?: (string) | null;
            /**
             * If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.
             * You must provide the backup codes in plain format or the corresponding bcrypt digest.
             */
            "backup_codes"?: Array<string>;
            /**
             * Metadata saved on the user, that is visible to both your Frontend and Backend APIs
             */
            "public_metadata"?: Record<string, unknown>;
            /**
             * Metadata saved on the user, that is only visible to your Backend API
             */
            "private_metadata"?: Record<string, unknown>;
            /**
             * Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.
             * Note: Since this data can be modified from the frontend, it is not guaranteed to be safe.
             */
            "unsafe_metadata"?: Record<string, unknown>;
            /**
             * If enabled, user can delete themselves via FAPI.
             * 
             */
            "delete_self_enabled"?: (boolean) | null;
            /**
             * A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).
             */
            "legal_accepted_at"?: (string) | null;
            /**
             * When set to `true` all legal checks are skipped.
             * It is not recommended to skip legal checks unless you are migrating a user to Clerk.
             */
            "skip_legal_checks"?: (boolean) | null;
            /**
             * When set to `true`, identification types are not enforced.
             * At least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).
             * Users created without required identification types cannot use those authentication strategies
             * It is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.
             */
            "skip_user_requirement"?: (boolean) | null;
            /**
             * If enabled, user can create organizations via FAPI.
             * 
             */
            "create_organization_enabled"?: (boolean) | null;
            /**
             * The maximum number of organizations the user can create. 0 means unlimited.
             * 
             */
            "create_organizations_limit"?: (number) | null;
            /**
             * A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).
             */
            "created_at"?: (string) | null;
            /**
             * When set to `true`, the user will bypass Device Trust checks during sign-in.
             */
            "bypass_client_trust"?: (boolean) | null;
            /**
             * When set to `true`, the user is created already banned and cannot sign in.
             * Requires the same plan support as the ban user endpoint.
             */
            "banned"?: (boolean) | null;
            /**
             * When set to `true`, the user is created already locked.
             * Requires the user lockout feature to be enabled on the instance.
             */
            "locked"?: (boolean) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["User"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/users/count": {
    parameters: __EmptyParameters;
    /**
     * Count users
     * Returns a total count of all users that match the given filtering criteria.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Counts users with the specified email addresses.
           * Accepts up to 100 email addresses.
           * Any email addresses not found are ignored.
           */
          "email_address"?: Array<string>;
          /**
           * Counts users with the specified phone numbers.
           * Accepts up to 100 phone numbers.
           * Any phone numbers not found are ignored.
           */
          "phone_number"?: Array<string>;
          /**
           * Counts users with the specified external IDs.
           * Accepts up to 100 external IDs.
           * Any external IDs not found are ignored.
           */
          "external_id"?: Array<string>;
          /**
           * Counts users with the specified usernames.
           * Accepts up to 100 usernames.
           * Any usernames not found are ignored.
           */
          "username"?: Array<string>;
          /**
           * Counts users with the specified web3 wallet addresses.
           * Accepts up to 100 web3 wallet addresses.
           * Any web3 wallet addresses not found are ignored.
           */
          "web3_wallet"?: Array<string>;
          /**
           * Counts users with the user IDs specified.
           * Accepts up to 100 user IDs.
           * Any user IDs not found are ignored.
           */
          "user_id"?: Array<string>;
          /**
           * Returns users that have memberships to the given organizations. For each organization ID, the `+` and `-`
           * can be prepended to the ID, which denote whether the respective organization should be included or
           * excluded from the result set. Accepts up to 100 organization IDs.
           */
          "organization_id"?: Array<string>;
          /**
           * Counts users that match the given query.
           * For possible matches, we check the email addresses, phone numbers, usernames, web3 wallets, user IDs, first and last names.
           * The query value doesn't need to match the exact value you are looking for, it is capable of partial matches as well.
           */
          "query"?: string;
          /**
           * Counts users with emails that match the given query, via case-insensitive partial match.
           * For example, `email_address_query=ello` will match a user with the email `HELLO@example.com`,
           * and will be included in the resulting count.
           */
          "email_address_query"?: string;
          /**
           * Counts users with phone numbers that match the given query, via case-insensitive partial match.
           * For example, `phone_number_query=555` will match a user with the phone number `+1555xxxxxxx`,
           * and will be included in the resulting count.
           */
          "phone_number_query"?: string;
          /**
           * Counts users with usernames that match the given query, via case-insensitive partial match.
           * For example, `username_query=CoolUser` will match a user with the username `SomeCoolUser`,
           * and will be included in the resulting count.
           */
          "username_query"?: string;
          /**
           * Returns users with names that match the given query, via case-insensitive partial match.
           */
          "name_query"?: string;
          /**
           * Counts users which are either banned (`banned=true`) or not banned (`banned=false`).
           */
          "banned"?: boolean;
          /**
           * Returns users whose last session activity was before the given date (with millisecond precision).
           * Example: use 1700690400000 to retrieve users whose last session activity was before 2023-11-23.
           */
          "last_active_at_before"?: number;
          /**
           * Returns users whose last session activity was after the given date (with millisecond precision).
           * Example: use 1700690400000 to retrieve users whose last session activity was after 2023-11-23.
           */
          "last_active_at_after"?: number;
          /**
           * Returns users that had session activity since the given date.
           * Example: use 1700690400000 to retrieve users that had session activity from 2023-11-23 until the current day.
           * Deprecated in favor of `last_active_at_after`.
           * @deprecated
           */
          "last_active_at_since"?: number;
          /**
           * Returns users who have been created before the given date (with millisecond precision).
           * Example: use 1730160000000 to retrieve users who have been created before 2024-10-29.
           */
          "created_at_before"?: number;
          /**
           * Returns users who have been created after the given date (with millisecond precision).
           * Example: use 1730160000000 to retrieve users who have been created after 2024-10-29.
           */
          "created_at_after"?: number;
          /**
           * Counts users whose last sign-in was before the given date (with millisecond precision).
           * Example: use 1700690400000 to count users whose last sign-in was before 2023-11-23.
           */
          "last_sign_in_at_before"?: number;
          /**
           * Counts users whose last sign-in was after the given date (with millisecond precision).
           * Example: use 1700690400000 to count users whose last sign-in was after 2023-11-23.
           */
          "last_sign_in_at_after"?: number;
          /**
           * Counts users with external accounts for the specified OAuth provider.
           * Must be used in combination with the `provider_user_id` parameter.
           * For example, use `provider=oauth_google&provider_user_id=12345` to count users with Google provider user ID 12345.
           * Accepts up to 100 providers.
           */
          "provider"?: string;
          /**
           * Counts users with the specified provider user IDs for a specific provider.
           * Must be used in combination with the `provider` parameter.
           * For example, use `provider=oauth_google&provider_user_id=12345` to count users with Google provider user ID 12345.
           * Accepts up to 100 provider user IDs.
           * Any provider user IDs not found are ignored.
           */
          "provider_user_id"?: Array<string>;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["User.Count"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/users/{user_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a user
     * Retrieve the details of a user
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the user to retrieve
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["User"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a user
     * Update a user's attributes.
     * 
     * You can set the user's primary contact identifiers (email address and phone numbers) by updating the `primary_email_address_id` and `primary_phone_number_id` attributes respectively.
     * Both IDs should correspond to verified identifications that belong to the user.
     * 
     * You can remove a user's username by setting the username attribute to null or the blank string "".
     * 
     * As of API version 2026-05-12, this endpoint no longer accepts `public_metadata`, `private_metadata`, or `unsafe_metadata`.
     * Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the user to update
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/27"];
        };
      };
      responses: {
        200: components["responses"]["User"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Delete a user
     * Delete the specified user
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user to delete
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/users/{user_id}/ban": {
    parameters: __EmptyParameters;
    /**
     * Ban a user
     * Marks the given user as banned, which means that all their sessions and OAuth grants are revoked and they are not allowed to sign in again. Revoked OAuth grants are not restored if the user is unbanned.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user to ban
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type76;
    };
  };
  "/users/{user_id}/unban": {
    parameters: __EmptyParameters;
    /**
     * Unban a user
     * Removes the ban mark from the given user.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user to unban
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type76;
    };
  };
  "/users/ban": {
    parameters: __EmptyParameters;
    /**
     * Ban multiple users
     * Marks multiple users as banned, which means that all their sessions are revoked and they are not allowed to sign in again.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            /**
             * Array of user IDs to ban
             */
            "user_ids": [string, ...string[]];
          };
        };
      };
      responses: __Type75;
    };
  };
  "/users/unban": {
    parameters: __EmptyParameters;
    /**
     * Unban multiple users
     * Removes the ban mark from multiple users.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            /**
             * Array of user IDs to unban
             */
            "user_ids": [string, ...string[]];
          };
        };
      };
      responses: __Type75;
    };
  };
  "/users/{user_id}/lock": {
    parameters: __EmptyParameters;
    /**
     * Lock a user
     * Marks the given user as locked, which means they are not allowed to sign in again until the lock expires.
     * Lock duration can be configured in the instance's restrictions settings.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user to lock
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type74;
    };
  };
  "/users/{user_id}/unlock": {
    parameters: __EmptyParameters;
    /**
     * Unlock a user
     * Removes the lock from the given user.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user to unlock
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type74;
    };
  };
  "/users/{user_id}/merge": {
    parameters: __EmptyParameters;
    /**
     * Merge another user into this user
     * Moves the identifications, connected accounts, passkeys, TOTP, backup codes, organization
     * memberships, membership requests, suggestions and metadata of the user in `from_user_id` onto the
     * user in the path, then deletes the `from_user_id` user.
     * Where both users have a value, the user in the path keeps its own. First and last name, profile
     * image, `external_id`, and the password are taken from the `from_user_id` user only where the user in
     * the path has none, so if it has no password, the `from_user_id` user's password signs in to it
     * afterwards. When both users have the same
     * identifier, the verified copy is kept. The `from_user_id` user's sessions are revoked.
     * With `dry_run`, the merge is computed and returned but nothing is changed.
     * 
     * A merge cannot be undone. The response's `deleted_user` is the `from_user_id` user as it was before
     * the merge, so store it if you may need it. It does not include passwords, TOTP secrets, backup codes,
     * passkeys or connected-account tokens, which cannot be restored. Use `dry_run` to preview a merge.
     * 
     * The merge sends a `user.merged` webhook alongside `user.updated` and `user.deleted`. Webhooks are not
     * delivered in order, so `user.updated` (the user now owning the `from_user_id` user's emails) can arrive
     * before `user.deleted`; handle `user.merged` by moving the `from_user_id` user's data to the user rather
     * than relying on that order. Moved organization memberships keep their ID, so their
     * `organizationMembership.updated` webhook carries the same membership ID with a different user.
     * 
     * Some users cannot be merged. The request then fails with a 409 `user_merge_not_allowed` error whose
     * `meta.reasons` lists every reason that applies:
     * - `user_banned`, `from_user_banned`: either user is banned.
     * - `user_directory_managed`, `from_user_directory_managed`: either user is linked to a SCIM directory.
     * - `from_user_enterprise_account`: the `from_user_id` user has a SAML or enterprise SSO account.
     * - `from_user_billing_payer`: the `from_user_id` user is a billing payer.
     * - `from_user_student_pack`: the `from_user_id` user has claimed a student pack.
     * - `too_many_resources`: the users have too many identifications and organization memberships, requests
     *   and suggestions combined to merge in one request. This reason is returned on its own.
     * - `same_user`: `from_user_id` is the user in the path.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user that remains after the merge
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/28"];
        };
      };
      responses: {
        /**
         * Success
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/29"];
          };
        };
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/users/{user_id}/profile_image": {
    parameters: __EmptyParameters;
    /**
     * Set user profile image
     * Update a user's profile image
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user to update the profile image for
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "multipart/form-data": __externalSchemas["#/x-openapi-content-mapper-projections/32"];
        };
      };
      responses: {
        200: components["responses"]["User"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["ClerkErrors"];
        404: components["responses"]["ClerkErrors"];
      };
    };
    /**
     * Delete user profile image
     * Delete a user's profile image
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user to delete the profile image for
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["User"];
        404: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/metadata": {
    parameters: __EmptyParameters;
    /**
     * Merge and update a user's metadata
     * Update a user's metadata attributes by merging existing values with the provided parameters.
     * 
     * This endpoint behaves differently than the *Update a user* endpoint.
     * Metadata values will not be replaced entirely.
     * Instead, a deep merge will be performed.
     * Deep means that any nested JSON objects will be merged as well.
     * 
     * You can remove metadata keys at any level by setting their value to `null`.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the user whose metadata will be updated and merged
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * Metadata saved on the user, that is visible to both your frontend and backend.
             * The new object will be merged with the existing value.
             */
            "public_metadata"?: Record<string, unknown>;
            /**
             * Metadata saved on the user that is only visible to your backend.
             * The new object will be merged with the existing value.
             */
            "private_metadata"?: Record<string, unknown>;
            /**
             * Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.
             * The new object will be merged with the existing value.
             * 
             * Note: Since this data can be modified from the frontend, it is not guaranteed to be safe.
             */
            "unsafe_metadata"?: Record<string, unknown>;
          };
        };
      };
      responses: __Type73;
    };
    /**
     * Replace a user's metadata
     * Replace a user's metadata attributes with the provided values.
     * 
     * Unlike `PATCH /v1/users/{user_id}/metadata` (merge semantics), this endpoint
     * replaces the supplied metadata fields entirely — the prior contents of each
     * supplied field are discarded. Fields omitted from the request body are
     * left unchanged.
     * 
     * Prefer the `PATCH` endpoint for partial updates. Use `PUT` only when you
     * explicitly intend to overwrite a metadata field wholesale.
     */
    put: {
      parameters: {
        path: {
          /**
           * The ID of the user whose metadata will be replaced
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * Metadata saved on the user, that is visible to both your frontend and backend.
             * The existing value will be replaced entirely with the new object.
             */
            "public_metadata"?: Record<string, unknown>;
            /**
             * Metadata saved on the user that is only visible to your backend.
             * The existing value will be replaced entirely with the new object.
             */
            "private_metadata"?: Record<string, unknown>;
            /**
             * Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.
             * The existing value will be replaced entirely with the new object.
             * 
             * Note: Since this data can be modified from the frontend, it is not guaranteed to be safe.
             */
            "unsafe_metadata"?: Record<string, unknown>;
          };
        };
      };
      responses: __Type73;
    };
  };
  "/users/{user_id}/billing/subscription": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a user's billing subscription
     * Retrieves the billing subscription for the specified user.
     * This includes subscription details, active plans, billing information, and payment status.
     * The subscription contains subscription items which represent the individual plans the user is subscribed to.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the user whose subscription to retrieve
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type56;
    };
  };
  "/users/{user_id}/billing/credits": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a user's credit balance
     * Retrieves the current credit balance for the specified user.
     * Credits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the user whose credit balance to retrieve
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type55;
    };
    /**
     * Adjust a user's credit balance
     * Increases or decreases the credit balance for the specified user.
     * Each adjustment is recorded as a ledger entry. The idempotency_key parameter
     * ensures that duplicate requests are safely handled.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user whose credit balance to adjust
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: __Type54;
      responses: __Type52;
    };
  };
  "/users/{user_id}/oauth_access_tokens/{provider}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve the OAuth access token of a user
     * Fetch the corresponding OAuth access token for a user that has previously authenticated with a particular OAuth provider.
     * For OAuth 2.0, if the access token has expired and we have a corresponding refresh token, the access token will be refreshed transparently the new one will be returned.
     * If another request is still refreshing the token, this endpoint may return HTTP 409 with the `resource_locked` error code. Retry the request after a short delay.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the user for which to retrieve the OAuth access token
           */
          "user_id": string;
          /**
           * The ID of the OAuth provider (e.g. `oauth_google`)
           */
          "provider": string;
        };
        query?: __Type29;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OAuthAccessToken"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/users/{user_id}/organization_memberships": {
    parameters: __EmptyParameters;
    /**
     * Retrieve all memberships for a user
     * Retrieve a paginated list of the user's organization memberships
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the user whose organization memberships we want to retrieve
           */
          "user_id": string;
        };
        query?: __Type20;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OrganizationMemberships"];
        403: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/organization_invitations": {
    parameters: __EmptyParameters;
    /**
     * Retrieve all invitations for a user
     * Retrieve a paginated list of the user's organization invitations
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the user whose organization invitations we want to retrieve
           */
          "user_id": string;
        };
        query?: {
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Filter organization invitations based on their status
           */
          "status"?: "pending" | "accepted" | "revoked" | "expired";
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OrganizationInvitationsWithPublicOrganizationData"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/users/{user_id}/remove_password": {
    parameters: __EmptyParameters;
    /**
     * Remove a user's password
     * Removes the password credential from the given user. This is a privileged operation and does not require the user's current password. Password removal is allowed even when the user has no other sign-in method configured.
     * 
     * If the user does not have a password, the user is returned unchanged and no password-deletion or user-update event is emitted. By default, existing sessions remain active. Set `sign_out_of_other_sessions` to `true` to revoke sessions active when the request is processed.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user whose password to remove
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/34"];
        };
      };
      responses: {
        200: components["responses"]["User"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/verify_password": {
    parameters: __EmptyParameters;
    /**
     * Verify the password of a user
     * Check that the user's password matches the supplied input.
     * Useful for custom auth flows and re-verification.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user for whom to verify the password
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/35"];
        };
      };
      responses: {
        /**
         * The provided password was correct.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": {
              "verified"?: boolean;
            };
          };
        };
        /**
         * The user does not have a password set.
         */
        400: __Type39;
        /**
         * The user is locked. Returned only when `honor_lockout` is `true`.
         */
        403: __Type39;
        /**
         * The user does not exist.
         */
        404: __Type39;
        /**
         * The provided password was incorrect.
         */
        422: __Type39;
        /**
         * Another password check for the user is in progress. Nothing was counted and the check can be retried.
         */
        429: __Type39;
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/verify_totp": {
    parameters: __EmptyParameters;
    /**
     * Verify a TOTP or backup code for a user
     * Verify that the provided TOTP or backup code is valid for the user.
     * Verifying a backup code will result it in being consumed (i.e. it will
     * become invalid).
     * Useful for custom auth flows and re-verification.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user for whom to verify the TOTP
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/36"];
        };
      };
      responses: {
        /**
         * The provided TOTP or backup code was correct.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": {
              "verified"?: boolean;
              "code_type"?: "totp" | "backup_code";
            };
          };
        };
        /**
         * The user does not have TOTP configured for their account.
         */
        400: __Type39;
        /**
         * The user is locked. Returned only when `honor_lockout` is `true`.
         */
        403: __Type39;
        /**
         * The user does not exist.
         */
        404: __Type39;
        /**
         * The provided TOTP or backup code was incorrect.
         */
        422: __Type39;
        /**
         * Another code check for the user is in progress. Nothing was counted and the check can be retried.
         */
        429: __Type39;
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/mfa": {
    parameters: __EmptyParameters;
    /**
     * Disable a user's MFA methods
     * Disable all of a user's MFA methods (e.g. OTP sent via SMS, TOTP on their authenticator app) at once.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user whose MFA methods are to be disabled
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type72;
    };
  };
  "/users/{user_id}/backup_code": {
    parameters: __EmptyParameters;
    /**
     * Disable all user's Backup codes
     * Disable all of a user's backup codes.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user whose backup codes are to be deleted.
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type72;
    };
  };
  "/users/{user_id}/passkeys/{passkey_identification_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete a user passkey
     * Delete the passkey identification for a given user. The user is notified through email or SMS unless the passkey registration was never completed.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user that owns the passkey identity
           */
          "user_id": string;
          /**
           * The ID of the passkey identity to be deleted
           */
          "passkey_identification_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/trusted_devices": {
    parameters: __EmptyParameters;
    /**
     * List a user's trusted devices
     * Returns the active trusted devices enrolled by the user.
     * @deprecated
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the user whose trusted devices are returned
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["TrustedDevice.List"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/trusted_devices/{trusted_device_id}": {
    parameters: __EmptyParameters;
    /**
     * Revoke a user's trusted device
     * Revokes an active trusted device enrolled by the user.
     * @deprecated
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user that owns the trusted device
           */
          "user_id": string;
          /**
           * The ID of the trusted device to revoke
           */
          "trusted_device_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["TrustedDevice"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/biometric_credentials": {
    parameters: __EmptyParameters;
    /**
     * List a user's biometric credentials
     * Returns the active biometric credentials enrolled by the user.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the user whose biometric credentials are returned
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["BiometricCredential.List"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/biometric_credentials/{biometric_credential_id}": {
    parameters: __EmptyParameters;
    /**
     * Revoke a user's biometric credential
     * Revokes an active biometric credential enrolled by the user.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user that owns the biometric credential
           */
          "user_id": string;
          /**
           * The ID of the biometric credential to revoke
           */
          "biometric_credential_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["BiometricCredential"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/web3_wallets/{web3_wallet_identification_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete a user web3 wallet
     * Delete the web3 wallet identification for a given user.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user that owns the web3 wallet
           */
          "user_id": string;
          /**
           * The ID of the web3 wallet identity to be deleted
           */
          "web3_wallet_identification_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/totp": {
    parameters: __EmptyParameters;
    /**
     * Delete all the user's TOTPs
     * Deletes all of the user's TOTPs.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user whose TOTPs are to be deleted
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type72;
    };
  };
  "/users/{user_id}/external_accounts/{external_account_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete External Account
     * Delete an external account by ID.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the user's external account
           */
          "user_id": string;
          /**
           * The ID of the external account to delete
           */
          "external_account_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/users/{user_id}/password/set_compromised": {
    parameters: __EmptyParameters;
    /**
     * Set a user's password as compromised
     * Sets the given user's password as compromised. The user will be prompted to reset their password on their next sign-in.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user to set the password as compromised
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            "revoke_all_sessions"?: (boolean) | null;
          };
        };
      };
      responses: __Type69;
    };
  };
  "/users/{user_id}/password/unset_compromised": {
    parameters: __EmptyParameters;
    /**
     * Unset a user's password as compromised
     * Sets the given user's password as no longer compromised. The user will no longer be prompted to reset their password on their next sign-in.
     * 
     * If the user is in reserved-email password quarantine, the quarantine is preserved and the returned user will still have `requires_password_reset` set to `true`. Reserved-email password quarantine can only be cleared by completing a password reset or changing/removing the password.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the user to unset the compromised status for
           */
          "user_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type69;
    };
  };
  "/invitations": {
    parameters: __EmptyParameters;
    /**
     * Create an invitation
     * Creates a new invitation for the given email address and sends the invitation email.
     * Keep in mind that you cannot create an invitation if there is already one for the given email address.
     * Also, trying to create an invitation for an email address that already exists in your application will result to an error.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/37"];
        };
      };
      responses: {
        200: components["responses"]["Invitation"];
        400: components["responses"]["ClerkErrors"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * List all invitations
     * Returns non-revoked invitations for your application, sorted by creation date.
     * Without `limit`, `offset` or `paginated=true`, returns at most 500 invitations.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Filter invitations based on their status
           */
          "status"?: "pending" | "accepted" | "revoked" | "expired";
          /**
           * Filter invitations based on their `email_address` or `id`
           */
          "query"?: string;
          /**
           * Returns invitations with the specified email addresses.
           * Accepts up to 100 email addresses.
           */
          "email_address"?: Array<string>;
          /**
           * Allows to return invitations in a particular order.
           * At the moment, you can order the returned invitations either by their `created_at`, `email_address` or `expires_at`.
           * In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.
           * For example, if you want invitations to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied.
           * Defaults to `-created_at`.
           */
          "order_by"?: string;
          /**
           * Whether to paginate the results.
           * If true, the results will be paginated.
           * If false, the results will not be paginated.
           */
          "paginated"?: boolean;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Invitation.List"];
      };
    };
  };
  "/invitations/bulk": {
    parameters: __EmptyParameters;
    /**
     * Create multiple invitations
     * Use this API operation to create multiple invitations for the provided email addresses. You can choose to send the
     * invitations as emails by setting the `notify` parameter to `true`. There cannot be an existing invitation for any
     * of the email addresses you provide unless you set `ignore_existing` to `true` for specific email addresses. Please
     * note that there must be no existing user for any of the email addresses you provide, and this rule cannot be bypassed.
     * 
     * This endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/38"];
        };
      };
      responses: {
        200: components["responses"]["Invitation.List"];
        400: components["responses"]["ClerkErrors"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/invitations/{invitation_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete an invitation
     * Permanently deletes the given invitation and the copies of the invitation email Clerk stored for its recipient.
     * Unlike revoking, deleting removes the invitation record itself, which helps honor a data erasure request from someone who was invited but never signed up.
     * Other records that contain the same email address, such as users or organization invitations, are not affected.
     * Invitations of any status can be deleted.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the invitation to delete
           */
          "invitation_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type41;
    };
  };
  "/invitations/{invitation_id}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revokes an invitation
     * Revokes the given invitation.
     * Revoking an invitation will prevent the user from using the invitation link that was sent to them.
     * However, it doesn't prevent the user from signing up if they follow the sign up flow.
     * Only active (i.e. non-revoked) invitations can be revoked.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the invitation to be revoked
           */
          "invitation_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Invitation.Revoked"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/organization_invitations": {
    parameters: __EmptyParameters;
    /**
     * Get a list of organization invitations for the current instance
     * This request returns the list of organization invitations for the instance.
     * Results can be paginated using the optional `limit` and `offset` query parameters.
     * You can filter them by providing the 'status' query parameter, that accepts multiple values.
     * You can change the order by providing the 'order' query parameter, that accepts multiple values.
     * You can filter by the invited user email address providing the `query` query parameter.
     * The organization invitations are ordered by descending creation date by default.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Allows to return organization invitations in a particular order.
           * At the moment, you can order the returned organization invitations either by their `created_at` or `email_address`.
           * In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.
           * For example, if you want organization invitations to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied.
           * Defaults to `-created_at`.
           */
          "order_by"?: string;
          /**
           * Filter organization invitations based on their status
           */
          "status"?: "pending" | "accepted" | "revoked" | "expired";
          /**
           * Filter organization invitations based on their `email_address`
           */
          "query"?: string;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OrganizationInvitationsWithPublicOrganizationData"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["ClerkErrors"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/allowlist_identifiers": {
    parameters: __EmptyParameters;
    /**
     * List all identifiers on the allow-list
     * Get a list of all identifiers allowed to sign up to an instance
     */
    get: {
      parameters: __Type30;
      responses: {
        200: components["responses"]["AllowlistIdentifier.List"];
        401: components["responses"]["AuthenticationInvalid"];
        402: components["responses"]["PaymentRequired"];
      };
    };
    /**
     * Add identifier to the allow-list
     * Create an identifier allowed to sign up to an instance
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/40"];
        };
      };
      responses: {
        200: components["responses"]["AllowlistIdentifier"];
        400: components["responses"]["ClerkErrors"];
        402: components["responses"]["PaymentRequired"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/allowlist_identifiers/{identifier_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete identifier from allow-list
     * Delete an identifier from the instance allow-list
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the identifier to delete from the allow-list
           */
          "identifier_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type68;
    };
  };
  "/blocklist_identifiers": {
    parameters: __EmptyParameters;
    /**
     * List all identifiers on the block-list
     * Get a list of all identifiers which are not allowed to access an instance
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["BlocklistIdentifier.List"];
        401: components["responses"]["AuthenticationInvalid"];
        402: components["responses"]["PaymentRequired"];
      };
    };
    /**
     * Add identifier to the block-list
     * Create an identifier that is blocked from accessing an instance
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The identifier to be added in the block-list.
             * This can be an email address, a phone number, or a web3 wallet.
             */
            "identifier": string;
          };
        };
      };
      responses: {
        200: components["responses"]["BlocklistIdentifier"];
        400: components["responses"]["ClerkErrors"];
        402: components["responses"]["PaymentRequired"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/blocklist_identifiers/{identifier_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete identifier from block-list
     * Delete an identifier from the instance block-list
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the identifier to delete from the block-list
           */
          "identifier_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type68;
    };
  };
  "/beta_features/instance_settings": {
    parameters: __EmptyParameters;
    /**
     * Update instance settings
     * Updates the settings of an instance
     */
    patch: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/41"];
        };
      };
      responses: {
        200: components["responses"]["InstanceSettings"];
        402: components["responses"]["PaymentRequired"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/beta_features/domain": {
    parameters: __EmptyParameters;
    /**
     * Update production instance domain
     * Change the domain of a production instance.
     * 
     * Changing the domain requires updating the [DNS records](https://clerk.com/docs/deployments/overview#dns-records) accordingly, deploying new [SSL certificates](https://clerk.com/docs/deployments/overview#deploy-certificates), updating your Social Connection's redirect URLs and setting the new keys in your code.
     * 
     * WARNING: Changing your domain will invalidate all current user sessions (i.e. users will be logged out). Also, while your application is being deployed, a small downtime is expected to occur.
     * 
     * Returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.
     * @deprecated
     */
    put: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The new home URL of the production instance e.g. https://www.example.com
             */
            "home_url"?: string;
            /**
             * Whether the domain is a secondary app.
             */
            "is_secondary"?: boolean;
          };
        };
      };
      responses: __Type67;
    };
  };
  "/actor_tokens": {
    parameters: __EmptyParameters;
    /**
     * Create actor token
     * Create an actor token that can be used to impersonate the given user.
     * The `actor` parameter needs to include at least a "sub" key whose value is the ID of the actor (impersonating) user.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/42"];
        };
      };
      responses: {
        200: components["responses"]["ActorToken"];
        400: components["responses"]["ClerkErrors"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["FeatureNotEnabled"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/actor_tokens/{actor_token_id}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revoke actor token
     * Revokes a pending actor token.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the actor token to be revoked.
           */
          "actor_token_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["ActorToken"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/domains": {
    parameters: __EmptyParameters;
    /**
     * List all instance domains
     * Use this endpoint to get a list of all domains for an instance.
     * The response will contain the primary domain for the instance and any satellite domains. Each domain in the response contains information about the URLs where Clerk operates and the required CNAME targets.
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["Domains"];
      };
    };
    /**
     * Add a domain
     * Add a new domain for your instance.
     * Useful in the case of multi-domain instances, allows adding satellite domains to an instance.
     * The new domain must have a `name`. The domain name can contain the port for development instances, like `localhost:3000`.
     * Set `is_satellite` to `true` to add a satellite domain.
     * To migrate a production instance from an active provider domain to its first custom primary domain,
     * set `is_satellite` to `false`. The custom domain becomes active and the provider domain stays attached.
     * Additional custom primary domains are not supported.
     * If you're planning to configure the new satellite domain to run behind a proxy, pass the `proxy_url` parameter accordingly.
     * Adding a custom primary domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The new domain name. Can contain the port for development instances.
             */
            "name": string;
            /**
             * Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.
             */
            "is_satellite": boolean;
            /**
             * The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.
             */
            "proxy_url"?: (string) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["Domain"];
        400: components["responses"]["ClerkErrors"];
        402: components["responses"]["ClerkErrors"];
        403: components["responses"]["ClerkErrors"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/domains/{domain_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete a domain
     * Deletes a domain for the instance.
     * The instance's active domain cannot be deleted.
     * Deleting a non-satellite domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the domain that will be deleted.
           */
          "domain_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        403: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a domain
     * The `proxy_url` can be updated only for production instances.
     * Update one of the instance's domains. Both primary and satellite domains can be updated.
     * If you choose to use Clerk via proxy, use this endpoint to specify the `proxy_url`.
     * Whenever you decide you'd rather switch to DNS setup for Clerk, simply set `proxy_url`
     * to `null` for the domain. When you update a production instance's primary domain name,
     * you have to make sure that you've completed all the necessary setup steps for DNS and
     * emails to work. Expect downtime otherwise. Updating a primary domain's name will also
     * update the instance's home origin, affecting the default application paths.
     * Updating the `name` or `is_secondary` of a primary domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the domain that will be updated.
           */
          "domain_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The new domain name. For development instances, can contain the port,
             * i.e `myhostname:3000`. For production instances, must be a valid FQDN,
             * i.e `mysite.com`. Cannot contain protocol scheme.
             */
            "name"?: (string) | null;
            /**
             * The full URL of the proxy that will forward requests to Clerk's Frontend API.
             * Can only be updated for production instances.
             */
            "proxy_url"?: (string) | null;
            /**
             * Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and
             * will be stored as part of the domain. This is useful for supporting multiple apps (one primary and
             * multiple secondaries) on the same root domain (eTLD+1).
             */
            "is_secondary"?: (boolean) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["Domain"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/instance": {
    parameters: __EmptyParameters;
    /**
     * Fetch the current instance
     * Fetches the current instance
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["Instance"];
      };
    };
    /**
     * Update instance settings
     * Updates the settings of an instance
     */
    patch: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.
             * Defaults to true for development instances.
             */
            "test_mode"?: (boolean) | null;
            /**
             * Whether the instance should be using the HIBP service to check passwords for breaches
             */
            "hibp"?: (boolean) | null;
            "support_email"?: (string) | null;
            "clerk_js_version"?: (string) | null;
            "development_origin"?: (string) | null;
            /**
             * For browser-like stacks such as browser extensions, Electron, or Capacitor.js (not officially supported), the instance allowed origins need to be updated with the request origin value. For Chrome extensions popup, background, or service worker pages, the origin is chrome-extension://extension_uuid. For Electron apps using `@clerk/electron`, the origins are the custom renderer scheme registered with `createClerkBridge()`, for example `my-app://renderer`, and, during development, the renderer's dev server origin, for example `http://localhost:5173`. For Capacitor, the origin is capacitor://localhost.
             * Send an empty array to remove all allowed origins. A null value leaves the current list unchanged.
             */
            "allowed_origins"?: (Array<string>) | null;
            /**
             * Subdomains of the instance's own domains that may originate requests while `subdomain_allowlist_enabled` is true. Each entry is either an exact host (`app.example.com`) or a wildcard anchored on a host beneath one of the instance's domains (`*.preview.example.com`), which covers every host under that anchor but not the anchor itself.
             * Entries are stored folded to lower case with any trailing dot removed, the form the origin check compares against, so entries differing only in those respects are one entry. Entries already stored are not validated again, so a list read back from the instance can always be written again unchanged. Send an empty array to remove all entries. A null value leaves the current list unchanged. Production instances only.
             */
            "allowed_subdomains"?: (Array<string>) | null;
            /**
             * Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only.
             */
            "subdomain_allowlist_enabled"?: (boolean) | null;
            /**
             * Whether the instance should operate in cookieless development mode (i.e. without third-party cookies).
             * Deprecated: Please use `url_based_session_syncing` instead.
             * @deprecated
             */
            "cookieless_dev"?: (boolean) | null;
            /**
             * Whether the instance should use URL-based session syncing in development mode (i.e. without third-party cookies).
             */
            "url_based_session_syncing"?: (boolean) | null;
            /**
             * When password is required at the instance level, sets the preferred sign-in strategy surfaced to Clerk components. Has no effect when password is not required. Defaults to `password`. Set to an empty string to clear the override.
             */
            "preferred_sign_in_strategy_when_password_required"?: "password" | "otp" | "";
          };
        };
      };
      responses: {
        /**
         * Accepted
         */
        204: __Type39;
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/instance/restrictions": {
    parameters: __EmptyParameters;
    /**
     * Update instance restrictions
     * Updates the restriction settings of an instance
     */
    patch: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            "allowlist"?: (boolean) | null;
            "blocklist"?: (boolean) | null;
            "allowlist_blocklist_disabled_on_sign_in"?: (boolean) | null;
            "block_email_subaddresses"?: (boolean) | null;
            "block_disposable_email_domains"?: (boolean) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["InstanceRestrictions"];
        402: components["responses"]["PaymentRequired"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/instance/protect": {
    parameters: __EmptyParameters;
    /**
     * Get instance protect settings
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["InstanceProtect"];
      };
    };
    /**
     * Update instance protect settings
     */
    patch: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * Set true to enforce Protect rules on this instance. Set false to stop enforcing and return the instance to its default posture, where traffic is still evaluated in shadow but nothing is blocked. This does not remove the instance from Protect.
             */
            "rules_enabled"?: (boolean) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["InstanceProtect"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/instance/communication": {
    parameters: __EmptyParameters;
    /**
     * Get instance communication settings
     * Retrieves the per-instance SMS communication settings, including the SMS country blocklist.
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["InstanceCommunication"];
      };
    };
    /**
     * Update instance communication settings
     * Replaces the SMS country blocklist for this instance. Pass the full set of ISO 3166-1
     * alpha-2 country codes that should be blocked; codes that aren't recognized as SMS-tier
     * countries are silently dropped from the persisted list. Omitting `blocked_country_codes`
     * is a no-op.
     * 
     */
    patch: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * ISO 3166-1 alpha-2 country codes to block for SMS delivery. Whole-list replacement. Codes must be uppercase, 2-letter, and unique within the array.
             */
            "blocked_country_codes"?: (Array<string>) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["InstanceCommunication"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/instance/oauth_application_settings": {
    parameters: __EmptyParameters;
    /**
     * Get OAuth application settings
     * Retrieves the settings for OAuth applications for the instance (dynamic client registration, JWT access tokens, etc.).
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["InstanceOAuthApplicationSettings"];
      };
    };
    /**
     * Update OAuth application settings
     * Updates the OAuth application settings for the instance.
     */
    patch: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).
             */
            "dynamic_oauth_client_registration"?: (boolean) | null;
            /**
             * Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.
             */
            "dynamic_client_allowed_scopes"?: (Array<string>) | null;
            /**
             * Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Accepts built-in keys and current custom catalog keys. `advertised` does not affect eligibility. Duplicate keys, unknown keys, and `offline_access` are rejected. An empty array or null resets to Clerk-provided defaults.
             * 
             */
            "default_scopes"?: (Array<string>) | null;
            /**
             * Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).
             */
            "oauth_jwt_access_tokens"?: (boolean) | null;
            /**
             * Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.
             */
            "aud_claim_enabled"?: (boolean) | null;
            /**
             * Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.
             */
            "aud_claim_refresh_backfill_enabled"?: (boolean) | null;
            /**
             * Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.
             */
            "pkce_required"?: (boolean) | null;
            /**
             * Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.
             */
            "client_id_metadata_documents_advertised"?: (boolean) | null;
            /**
             * When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.
             */
            "client_id_metadata_documents_only_allow_pre_registered_clients"?: (boolean) | null;
            /**
             * When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.
             */
            "client_id_metadata_documents_block_implicitly_allowed_clients"?: (boolean) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["InstanceOAuthApplicationSettings"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/instance/change_domain": {
    parameters: __EmptyParameters;
    /**
     * Update production instance domain
     * Change the domain of a production instance.
     * 
     * Changing the domain requires updating the [DNS records](https://clerk.com/docs/deployments/overview#dns-records) accordingly, deploying new [SSL certificates](https://clerk.com/docs/deployments/overview#deploy-certificates), updating your Social Connection's redirect URLs and setting the new keys in your code.
     * 
     * WARNING: Changing your domain will invalidate all current user sessions (i.e. users will be logged out). Also, while your application is being deployed, a small downtime is expected to occur.
     * 
     * Returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The new home URL of the production instance e.g. https://www.example.com
             */
            "home_url"?: string;
            /**
             * Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and
             * will be stored as part of the domain. This is useful for supporting multiple apps (one primary and
             * multiple secondaries) on the same root domain (eTLD+1).
             */
            "is_secondary"?: boolean;
          };
        };
      };
      responses: __Type67;
    };
  };
  "/instance/organization_settings": {
    parameters: __EmptyParameters;
    /**
     * Get instance organization settings
     * Retrieves the organization settings of the instance
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["OrganizationSettings"];
        402: components["responses"]["PaymentRequired"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Update instance organization settings
     * Updates the organization settings of the instance
     */
    patch: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            "enabled"?: (boolean) | null;
            "max_allowed_memberships"?: (number) | null;
            "admin_delete_enabled"?: (boolean) | null;
            "domains_enabled"?: (boolean) | null;
            "slug_disabled"?: (boolean) | null;
            /**
             * Specify which enrollment modes to enable for your Organization Domains.
             * Supported modes are 'automatic_invitation' & 'automatic_suggestion'.
             */
            "domains_enrollment_modes"?: Array<string>;
            /**
             * Specify what the default organization role is for an organization creator.
             */
            "creator_role_id"?: (string) | null;
            /**
             * Specify what the default organization role is for the organization domains.
             */
            "domains_default_role_id"?: (string) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["OrganizationSettings"];
        400: components["responses"]["ClerkErrors"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/webhooks/svix": {
    parameters: __EmptyParameters;
    /**
     * Create a Svix app
     * Create a Svix app and associate it with the current instance
     */
    post: __Type66;
    /**
     * Delete a Svix app
     * Delete a Svix app and disassociate it from the current instance
     */
    delete: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Svix app was successfully deleted
         */
        204: __Type39;
        400: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/webhooks/svix_url": {
    parameters: __EmptyParameters;
    /**
     * Create a Svix Dashboard URL
     * Generate a new URL for accessing the Svix's management dashboard for that particular instance
     */
    post: __Type66;
  };
  "/jwt_templates": {
    parameters: __EmptyParameters;
    /**
     * List all templates
     */
    get: {
      parameters: __Type30;
      responses: {
        200: components["responses"]["JWTTemplate.List"];
      };
    };
    /**
     * Create a JWT template
     * Create a new JWT template
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: __Type64;
      responses: __Type61;
    };
  };
  "/jwt_templates/{template_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a template
     * Retrieve the details of a given JWT template
     */
    get: {
      parameters: __Type60;
      responses: {
        200: components["responses"]["JWTTemplate"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a JWT template
     * Updates an existing JWT template
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the JWT template to update
           */
          "template_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: __Type64;
      responses: __Type61;
    };
    /**
     * Delete a Template
     * 
     */
    delete: {
      parameters: __Type60;
      responses: __Type33;
    };
  };
  "/machines": {
    parameters: __EmptyParameters;
    /**
     * Get a list of machines for an instance
     * This request returns the list of machines for an instance. The machines are
     * ordered by descending creation date (i.e. most recent machines will be
     * returned first)
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Returns machines with ID or name that match the given query. Uses exact match for machine ID and partial match for name.
           */
          "query"?: string;
          /**
           * Allows to return machines in a particular order.
           * You can order the returned machines by their `name` or `created_at`.
           * To specify the direction, use the `+` or `-` symbols prepended to the property to order by.
           * For example, to return machines in descending order by `created_at`, use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied.
           * Defaults to `-created_at`.
           */
          "order_by"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Machine.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create a machine
     * Creates a new machine.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/43"];
        };
      };
      responses: {
        200: components["responses"]["Machine.Created"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/machines/{machine_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a machine
     * Returns the details of a machine.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the machine to retrieve
           */
          "machine_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type58;
    };
    /**
     * Update a machine
     * Updates an existing machine.
     * Only the provided fields will be updated.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the machine to update
           */
          "machine_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The name of the machine
             */
            "name"?: string;
            /**
             * The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.
             */
            "default_token_ttl"?: number;
          };
        };
      };
      responses: __Type58;
    };
    /**
     * Delete a machine
     * Deletes a machine.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the machine to delete
           */
          "machine_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Machine.Deleted"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/machines/{machine_id}/secret_key": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a machine secret key
     * Returns the secret key for a machine.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the machine to retrieve the secret key for
           */
          "machine_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Machine.SecretKey"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/machines/{machine_id}/secret_key/rotate": {
    parameters: __EmptyParameters;
    /**
     * Rotate a machine's secret key
     * Rotates the machine's secret key.
     * When the secret key is rotated, make sure to update it in your machine/application.
     * The previous secret key will remain valid for the duration specified by the previous_token_ttl parameter.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the machine to rotate the secret key for
           */
          "machine_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The time in seconds that the previous secret key will remain valid after rotation.
             * This ensures a graceful transition period for updating applications with the new secret key.
             * Set to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).
             */
            "previous_token_ttl": number;
          };
        };
      };
      responses: {
        200: components["responses"]["Machine.SecretKey"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/machines/{machine_id}/scopes": {
    parameters: __EmptyParameters;
    /**
     * Create a machine scope
     * Creates a new machine scope, allowing the specified machine to access another machine.
     * Maximum of 150 scopes per machine.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the machine that will have access to another machine
           */
          "machine_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The ID of the machine that will be scoped to the current machine
             */
            "to_machine_id": string;
          };
        };
      };
      responses: {
        200: components["responses"]["MachineScope"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/machines/{machine_id}/scopes/{other_machine_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete a machine scope
     * Deletes a machine scope, removing access from one machine to another.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the machine that has access to another machine
           */
          "machine_id": string;
          /**
           * The ID of the machine that is being accessed
           */
          "other_machine_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["MachineScope.Deleted"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organizations": {
    parameters: __EmptyParameters;
    /**
     * Get a list of organizations for an instance
     * This request returns the list of organizations for an instance.
     * Results can be paginated using the optional `limit` and `offset` query parameters.
     * The organizations are ordered by descending creation date.
     * Most recent organizations will be returned first.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Flag to denote whether the member counts of each organization should be included in the response or not.
           */
          "include_members_count"?: boolean;
          /**
           * Flag to denote whether or not to include a member with elevated permissions who is not currently a member of the organization.
           */
          "include_missing_member_with_elevated_permissions"?: boolean;
          /**
           * Returns organizations with ID, name, or slug that match the given query.
           * Uses exact match for organization ID and partial match for name and slug.
           */
          "query"?: string;
          /**
           * Returns organizations that include any of the specified user IDs as members. Any user IDs not found are ignored.
           * For each user ID, the `+` and `-` can be prepended to the ID, which denote whether the
           * respective organization should be included or excluded from the result set.
           */
          "user_id"?: Array<string>;
          /**
           * Returns organizations with the organization IDs specified. Any organization IDs not found are ignored.
           * For each organization ID, the `+` and `-` can be prepended to the ID, which denote whether the
           * respective organization should be included or excluded from the result set. Accepts up to 100 organization IDs.
           * Example: ?organization_id=+org_1&organization_id=-org_2
           */
          "organization_id"?: Array<string>;
          /**
           * Allows to return organizations in a particular order.
           * At the moment, you can order the returned organizations either by their `name`, `created_at` or `members_count`.
           * In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.
           * For example, if you want organizations to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied.
           * Defaults to `-created_at`.
           */
          "order_by"?: string;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Organizations"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create an organization
     * Creates a new organization with the given name for an instance.
     * You can specify an optional slug for the new organization.
     * If provided, the organization slug can contain only lowercase alphanumeric characters (letters and digits) and the dash "-".
     * Organization slugs must be unique for the instance.
     * You can provide additional metadata for the organization and set any custom attribute you want.
     * Organizations support private and public metadata.
     * Private metadata can only be accessed from the Backend API.
     * Public metadata can be accessed from the Backend API, and are read-only from the Frontend API.
     * The `created_by` user will see this as their [active organization](https://clerk.com/docs/organizations/overview#active-organization)
     * the next time they create a session, presuming they don't explicitly set a different organization as active before then.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The name of the new organization.
             * May not contain URLs or HTML.
             * Max length: 256
             */
            "name": string;
            /**
             * The ID of the User who will become the administrator for the new organization
             */
            "created_by"?: (string) | null;
            /**
             * Metadata saved on the organization, accessible only from the Backend API
             */
            "private_metadata"?: (Record<string, unknown>) | null;
            /**
             * Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API
             */
            "public_metadata"?: (Record<string, unknown>) | null;
            /**
             * A slug for the new organization.
             * Can contain only lowercase alphanumeric characters and the dash "-".
             * Must be unique for the instance.
             * This field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).
             */
            "slug"?: (string) | null;
            /**
             * The maximum number of memberships allowed for this organization
             */
            "max_allowed_memberships"?: (number) | null;
            /**
             * A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).
             */
            "created_at"?: (string) | null;
            /**
             * The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.
             */
            "role_set_key"?: (string) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["Organization"];
        400: components["responses"]["ClerkErrors"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organizations/{organization_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve an organization by ID or slug
     * Fetches the organization whose ID or slug matches the provided `id_or_slug` URL query parameter.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID or slug of the organization
           */
          "organization_id": string;
        };
        query?: {
          /**
           * Flag to denote whether or not the organization's members count should be included in the response.
           */
          "include_members_count"?: boolean;
          /**
           * Flag to denote whether or not to include a member with elevated permissions who is not currently a member of the organization.
           */
          "include_missing_member_with_elevated_permissions"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Organization"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update an organization
     * Updates an existing organization.
     * 
     * As of API version 2026-05-12, this endpoint no longer accepts `public_metadata` or `private_metadata`.
     * Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the organization to update
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The new name of the organization.
             * May not contain URLs or HTML.
             * Max length: 256
             */
            "name"?: (string) | null;
            /**
             * The new slug of the organization, which needs to be unique in the instance
             */
            "slug"?: (string) | null;
            /**
             * The maximum number of memberships allowed for this organization
             */
            "max_allowed_memberships"?: (number) | null;
            /**
             * If true, an admin can delete this organization with the Frontend API.
             */
            "admin_delete_enabled"?: (boolean) | null;
            /**
             * Whether this organization can configure self-serve enterprise SSO.
             */
            "self_serve_sso_enabled"?: (boolean) | null;
            /**
             * Whether this organization can configure self-serve Directory Sync (SCIM).
             */
            "self_serve_directory_sync_enabled"?: (boolean) | null;
            /**
             * A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).
             */
            "created_at"?: (string) | null;
            /**
             * The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.
             */
            "role_set_key"?: (string) | null;
            /**
             * Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.
             * Every role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.
             * Mapping a role that both role sets include moves its members to the destination role.
             * Memberships are reassigned asynchronously after the response.
             */
            "reassignment_mappings"?: (components["schemas"]["ReassignmentMappings"]);
          };
        };
      };
      responses: {
        200: components["responses"]["Organization"];
        400: components["responses"]["ClerkErrors"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Delete an organization
     * Deletes the given organization.
     * Please note that deleting an organization will also delete all memberships and invitations.
     * This is not reversible.
     * 
     * After the organization is deleted, any user's active sessions that contain the deleted
     * organization will be cleared.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the organization to delete
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type41;
    };
  };
  "/organizations/{organization_id}/metadata": {
    parameters: __EmptyParameters;
    /**
     * Merge and update metadata for an organization
     * Update organization metadata attributes by merging existing values with the provided parameters.
     * Metadata values will be updated via a deep merge.
     * Deep meaning that any nested JSON objects will be merged as well.
     * You can remove metadata keys at any level by setting their value to `null`.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the organization for which metadata will be merged or updated
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * Metadata saved on the organization, that is visible to both your frontend and backend.
             * The new object will be merged with the existing value.
             */
            "public_metadata"?: Record<string, unknown>;
            /**
             * Metadata saved on the organization that is only visible to your backend.
             * The new object will be merged with the existing value.
             */
            "private_metadata"?: Record<string, unknown>;
          };
        };
      };
      responses: __Type57;
    };
    /**
     * Replace metadata for an organization
     * Replace an organization's metadata attributes with the provided values.
     * Unlike `PATCH /v1/organizations/{organization_id}/metadata` (merge semantics), this
     * endpoint replaces the supplied metadata fields entirely — the prior contents of each
     * supplied field are discarded. Fields omitted from the request body are left unchanged.
     * Prefer the `PATCH` endpoint for partial updates. Use `PUT` only when you explicitly
     * intend to overwrite a metadata field wholesale.
     */
    put: {
      parameters: {
        path: {
          /**
           * The ID of the organization whose metadata will be replaced
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * Metadata saved on the organization, that is visible to both your frontend and backend.
             * The existing value will be replaced entirely with the new object.
             */
            "public_metadata"?: Record<string, unknown>;
            /**
             * Metadata saved on the organization that is only visible to your backend.
             * The existing value will be replaced entirely with the new object.
             */
            "private_metadata"?: Record<string, unknown>;
          };
        };
      };
      responses: __Type57;
    };
  };
  "/organizations/{organization_id}/logo": {
    parameters: __EmptyParameters;
    /**
     * Upload a logo for the organization
     * Set or replace an organization's logo, by uploading an image file.
     * This endpoint uses the `multipart/form-data` request content type and accepts a file of image type.
     * The file size cannot exceed 10MB.
     * Only the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.
     */
    put: {
      parameters: {
        path: {
          /**
           * The ID of the organization for which to upload a logo
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "multipart/form-data": __externalSchemas["#/x-openapi-content-mapper-projections/44"];
        };
      };
      responses: {
        200: components["responses"]["OrganizationWithLogo"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        413: components["responses"]["ClerkErrors"];
      };
    };
    /**
     * Delete the organization's logo.
     * Delete the organization's logo.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the organization for which the logo will be deleted.
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Organization"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/organizations/{organization_id}/billing/subscription": {
    parameters: __EmptyParameters;
    /**
     * Retrieve an organization's billing subscription
     * Retrieves the billing subscription for the specified organization.
     * This includes subscription details, active plans, billing information, and payment status.
     * The subscription contains subscription items which represent the individual plans the organization is subscribed to.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the organization whose subscription to retrieve
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type56;
    };
  };
  "/organizations/{organization_id}/billing/credits": {
    parameters: __EmptyParameters;
    /**
     * Retrieve an organization's credit balance
     * Retrieves the current credit balance for the specified organization.
     * Credits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the organization whose credit balance to retrieve
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type55;
    };
    /**
     * Adjust an organization's credit balance
     * Increases or decreases the credit balance for the specified organization.
     * Each adjustment is recorded as a ledger entry. The idempotency_key parameter
     * ensures that duplicate requests are safely handled.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the organization whose credit balance to adjust
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: __Type54;
      responses: __Type52;
    };
  };
  "/organizations/{organization_id}/invitations": {
    parameters: __EmptyParameters;
    /**
     * Create and send an organization invitation
     * Creates a new organization invitation and sends an email to the provided `email_address` with a link to accept the invitation and join the organization.
     * You can specify the `role` for the invited organization member.
     * 
     * New organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.
     * 
     * The request body supports passing an optional `redirect_url` parameter.
     * When the invited user clicks the link to accept the invitation, they will be redirected to the URL provided.
     * Use this parameter to implement a custom invitation acceptance flow.
     * 
     * You can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter.
     * That user must be a member with administrator privileges in the organization.
     * Only "admin" members can create organization invitations.
     * 
     * You can optionally provide public and private metadata for the organization invitation.
     * The public metadata are visible by both the Frontend and the Backend whereas the private ones only by the Backend.
     * When the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the organization for which to send the invitation
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/46"];
        };
      };
      responses: {
        200: components["responses"]["OrganizationInvitation"];
        400: components["responses"]["ClerkErrors"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        429: components["responses"]["TooManyRequests"];
      };
    };
    /**
     * Get a list of organization invitations
     * This request returns the list of organization invitations.
     * Results can be paginated using the optional `limit` and `offset` query parameters.
     * You can filter them by providing the 'status' query parameter, that accepts multiple values.
     * The organization invitations are ordered by descending creation date.
     * Most recent invitations will be returned first.
     * Any invitations created as a result of an Organization Domain are not included in the results.
     */
    get: {
      parameters: {
        path: __Type46;
        query?: {
          /**
           * Filter organization invitations based on their status
           */
          "status"?: "pending" | "accepted" | "revoked" | "expired";
          /**
           * Returns organization invitations inviting the specified email address.
           */
          "email_address"?: string;
          /**
           * Allows to return organization invitations in a particular order.
           * You can order the returned organization invitations either by their `created_at` or `email_address`.
           * In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.
           * For example, if you want organization invitations to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied.
           * Defaults to `-created_at`.
           */
          "order_by"?: string;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OrganizationInvitations"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organizations/{organization_id}/invitations/bulk": {
    parameters: __EmptyParameters;
    /**
     * Bulk create and send organization invitations
     * Creates new organization invitations in bulk and sends out emails to the provided email addresses with a link to accept the invitation and join the organization.
     * 
     * This endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.
     * 
     * You can specify a different `role` for each invited organization member.
     * New organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.
     * The request body supports passing an optional `redirect_url` parameter for each invitation.
     * When the invited user clicks the link to accept the invitation, they will be redirected to the provided URL.
     * Use this parameter to implement a custom invitation acceptance flow.
     * You can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter. Each invitation
     * can have a different inviter user.
     * Inviter users must be members with administrator privileges in the organization.
     * Only "admin" members can create organization invitations.
     * You can optionally provide public and private metadata for each organization invitation. The public metadata are visible
     * by both the Frontend and the Backend, whereas the private metadata are only visible by the Backend.
     * When the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.
     */
    post: {
      parameters: {
        path: __Type46;
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/47"];
        };
      };
      responses: {
        200: components["responses"]["OrganizationInvitations"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        429: components["responses"]["TooManyRequests"];
      };
    };
  };
  "/organizations/{organization_id}/invitations/pending": {
    parameters: __EmptyParameters;
    /**
     * Get a list of pending organization invitations
     * This request returns the list of organization invitations with "pending" status.
     * These are the organization invitations that can still be used to join the organization, but have not been accepted by the invited user yet.
     * Results can be paginated using the optional `limit` and `offset` query parameters.
     * The organization invitations are ordered by descending creation date.
     * Most recent invitations will be returned first.
     * Any invitations created as a result of an Organization Domain are not included in the results.
     * @deprecated
     */
    get: {
      parameters: {
        path: __Type46;
        query?: __Type20;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OrganizationInvitations"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/organizations/{organization_id}/invitations/{invitation_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve an organization invitation by ID
     * Use this request to get an existing organization invitation by ID.
     */
    get: {
      parameters: __Type51;
      responses: __Type49;
    };
  };
  "/organizations/{organization_id}/invitations/{invitation_id}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revoke a pending organization invitation
     * Use this request to revoke a previously issued organization invitation.
     * Revoking an organization invitation makes it invalid; the invited user will no longer be able to join the organization with the revoked invitation.
     * Only organization invitations with "pending" status can be revoked.
     * The request accepts the `requesting_user_id` parameter to specify the user which revokes the invitation.
     * Only users with "admin" role can revoke invitations.
     */
    post: {
      parameters: __Type51;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The ID of the user that revokes the invitation.
             * Must be an administrator in the organization.
             */
            "requesting_user_id"?: (string) | null;
          };
        };
      };
      responses: __Type49;
    };
  };
  "/organization_roles": {
    parameters: __EmptyParameters;
    /**
     * Get a list of organization roles
     * This request returns the list of organization roles for the instance.
     * Results can be paginated using the optional `limit` and `offset` query parameters.
     * The organization roles are ordered by descending creation date.
     * Most recent roles will be returned first.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Returns organization roles with ID, name, or key that match the given query.
           * Uses exact match for organization role ID and partial match for name and key.
           */
          "query"?: string;
          /**
           * Allows to return organization roles in a particular order.
           * At the moment, you can order the returned organization roles by their `created_at`, `name`, or `key`.
           * In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.
           * For example, if you want organization roles to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied.
           * Defaults to `-created_at`.
           */
          "order_by"?: string;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Roles"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create an organization role
     * Creates a new organization role with the given name and permissions for an instance.
     * The key must be unique for the instance and start with the 'org:' prefix, followed by lowercase alphanumeric characters and underscores only.
     * You can optionally provide a description for the role and specify whether it should be included in the initial role set.
     * Organization roles support permissions that can be assigned to control access within the organization.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The name of the new organization role
             */
            "name": string;
            /**
             * A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.
             */
            "key": string;
            /**
             * Optional description for the role
             */
            "description"?: (string) | null;
            /**
             * Array of permission IDs to assign to the role
             */
            "permissions"?: (Array<string>) | null;
            /**
             * Whether this role should be included in the initial role set
             */
            "include_in_initial_role_set"?: (boolean) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["Role"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organization_roles/{organization_role_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve an organization role
     * Use this request to retrieve an existing organization role by its ID.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the organization role
           */
          "organization_role_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Role"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update an organization role
     * Updates an existing organization role.
     * You can update the name, key, description, and permissions of the role.
     * All parameters are optional - you can update only the fields you want to change.
     * If the role is used as a creator role or domain default role, updating the key will cascade the update to the organization settings.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the organization role to update
           */
          "organization_role_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The new name for the organization role
             */
            "name"?: (string) | null;
            /**
             * A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.
             */
            "key"?: (string) | null;
            /**
             * Optional description for the role
             */
            "description"?: (string) | null;
            /**
             * Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.
             */
            "permissions"?: (Array<string>) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["Role"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Delete an organization role
     * Deletes the organization role.
     * The role cannot be deleted if it is currently used as the default creator role, domain default role, assigned to any members, or exists in any invitations.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the organization role to delete
           */
          "organization_role_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organization_roles/{organization_role_id}/permissions/{permission_id}": {
    parameters: __EmptyParameters;
    /**
     * Assign a permission to an organization role
     * Assigns a permission to an organization role
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the organization role
           */
          "organization_role_id": string;
          /**
           * The ID of the permission to assign
           */
          "permission_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Role"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
      };
    };
    /**
     * Remove a permission from an organization role
     * Removes a permission from an organization role
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the organization role
           */
          "organization_role_id": string;
          /**
           * The ID of the permission to remove
           */
          "permission_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Role"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organizations/{organization_id}/memberships": {
    parameters: __EmptyParameters;
    /**
     * Create a new organization membership
     * Adds a user as a member to the given organization.
     * Only users in the same instance as the organization can be added as members.
     * 
     * This organization will be the user's [active organization] (https://clerk.com/docs/organizations/overview#active-organization)
     * the next time they create a session, presuming they don't explicitly set a
     * different organization as active before then.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the organization where the new membership will be created
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The ID of the user that will be added as a member in the organization.
             * The user needs to exist in the same instance as the organization and must not be a member of the given organization already.
             */
            "user_id": string;
            /**
             * The role that the new member will have in the organization.
             */
            "role": string;
            /**
             * Metadata saved on the organization membership, that is visible to both your frontend and backend.
             */
            "public_metadata"?: (Record<string, unknown>) | null;
            /**
             * Metadata saved on the organization membership that is only visible to your backend.
             */
            "private_metadata"?: (Record<string, unknown>) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["OrganizationMembership"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Get a list of all members of an organization
     * Retrieves all user memberships for the given organization
     */
    get: {
      parameters: {
        path: __Type46;
        query?: {
          /**
           * Sorts organizations memberships by phone_number, email_address, created_at, first_name, last_name or username.
           * By prepending one of those values with + or -, we can choose to sort in ascending (ASC) or descending (DESC) order."
           */
          "order_by"?: string;
          /**
           * Returns users with the user IDs specified. For each user ID, the `+` and `-` can be
           * prepended to the ID, which denote whether the respective user ID should be included or
           * excluded from the result set. Accepts up to 100 user IDs. Any user IDs not found are ignored.
           */
          "user_id"?: Array<string>;
          /**
           * Returns users with the specified email addresses. Accepts up to 100 email addresses. Any email addresses not found are ignored.
           */
          "email_address"?: Array<string>;
          /**
           * Returns users with the specified phone numbers. Accepts up to 100 phone numbers. Any phone numbers not found are ignored.
           */
          "phone_number"?: Array<string>;
          /**
           * Returns users with the specified usernames.
           * Accepts up to 100 usernames.
           * Any usernames not found are ignored.
           */
          "username"?: Array<string>;
          /**
           * Returns users with the specified web3 wallet addresses.
           * Accepts up to 100 web3 wallet addresses.
           * Any web3 wallet addresses not found are ignored.
           */
          "web3_wallet"?: Array<string>;
          /**
           * Returns users with the specified roles. Accepts up to 100 roles. Any roles not found are ignored.
           */
          "role"?: Array<string>;
          /**
           * Returns users that match the given query.
           * For possible matches, we check the email addresses, phone numbers, usernames, web3 wallets, user IDs, first and last names.
           * The query value doesn't need to match the exact value you are looking for, it is capable of partial matches as well.
           */
          "query"?: string;
          /**
           * Returns users with emails that match the given query, via case-insensitive partial match.
           * For example, `email_address_query=ello` will match a user with the email `HELLO@example.com`.
           */
          "email_address_query"?: string;
          /**
           * Returns users with phone numbers that match the given query, via case-insensitive partial match.
           * For example, `phone_number_query=555` will match a user with the phone number `+1555xxxxxxx`.
           */
          "phone_number_query"?: string;
          /**
           * Returns users with usernames that match the given query, via case-insensitive partial match.
           * For example, `username_query=CoolUser` will match a user with the username `SomeCoolUser`.
           */
          "username_query"?: string;
          /**
           * Returns users with names that match the given query, via case-insensitive partial match.
           */
          "name_query"?: string;
          /**
           * Returns users whose last session activity was before the given date (with millisecond precision).
           * Example: use 1700690400000 to retrieve users whose last session activity was before 2023-11-23.
           */
          "last_active_at_before"?: number;
          /**
           * Returns users whose last session activity was after the given date (with millisecond precision).
           * Example: use 1700690400000 to retrieve users whose last session activity was after 2023-11-23.
           */
          "last_active_at_after"?: number;
          /**
           * Returns users who have been created before the given date (with millisecond precision).
           * Example: use 1730160000000 to retrieve users who have been created before 2024-10-29.
           */
          "created_at_before"?: number;
          /**
           * Returns users who have been created after the given date (with millisecond precision).
           * Example: use 1730160000000 to retrieve users who have been created after 2024-10-29.
           */
          "created_at_after"?: number;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OrganizationMemberships"];
        401: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organizations/{organization_id}/memberships/{user_id}": {
    parameters: __EmptyParameters;
    /**
     * Update an organization membership
     * Updates the properties of an existing organization membership
     */
    patch: {
      parameters: __Type48;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The new role of the given membership.
             */
            "role": string;
          };
        };
      };
      responses: {
        200: components["responses"]["OrganizationMembership"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Remove a member from an organization
     * Removes the given membership from the organization
     */
    delete: {
      parameters: __Type48;
      responses: {
        200: components["responses"]["OrganizationMembership"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organizations/{organization_id}/memberships/{user_id}/metadata": {
    parameters: __EmptyParameters;
    /**
     * Merge and update organization membership metadata
     * Update an organization membership's metadata attributes by merging existing values with the provided parameters.
     * Metadata values will be updated via a deep merge. Deep means that any nested JSON objects will be merged as well.
     * You can remove metadata keys at any level by setting their value to `null`.
     */
    patch: {
      parameters: __Type48;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * Metadata saved on the organization membership, that is visible to both your frontend and backend.
             * The new object will be merged with the existing value.
             */
            "public_metadata"?: Record<string, unknown>;
            /**
             * Metadata saved on the organization membership that is only visible to your backend.
             * The new object will be merged with the existing value.
             */
            "private_metadata"?: Record<string, unknown>;
          };
        };
      };
      responses: {
        200: components["responses"]["OrganizationMembership"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organizations/{organization_id}/domains": {
    parameters: __EmptyParameters;
    /**
     * Create a new organization domain.
     * Creates a new organization domain. By default the domain is verified, but can be optionally set to unverified.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the organization where the new domain will be created.
           */
          "organization_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The name of the new domain
             */
            "name"?: string;
            /**
             * The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`
             */
            "enrollment_mode"?: string;
            /**
             * The status of domain's verification. Defaults to true
             */
            "verified"?: (boolean) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["OrganizationDomain"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Get a list of all domains of an organization.
     * Get a list of all domains of an organization.
     */
    get: {
      parameters: {
        path: __Type46;
        query?: {
          /**
           * Filter domains by their verification status. `true` or `false`
           */
          "verified"?: string;
          /**
           * Filter domains by their enrollment mode. Accepts `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`.
           * Prefix a value with `-` to exclude it instead (e.g. `-enterprise_sso`). Include and exclude filters can be combined and compose as AND.
           */
          "enrollment_mode"?: string;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OrganizationDomains"];
        401: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organizations/{organization_id}/domains/{domain_id}": {
    parameters: __EmptyParameters;
    /**
     * Update an organization domain.
     * Updates the properties of an existing organization domain.
     */
    patch: {
      parameters: __Type45;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`
             */
            "enrollment_mode"?: (string) | null;
            /**
             * The status of the domain's verification
             */
            "verified"?: (boolean) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["OrganizationDomain"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Remove a domain from an organization.
     * Removes the given domain from the organization.
     */
    delete: {
      parameters: __Type45;
      responses: {
        200: components["responses"]["DeletedObject"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/organizations/{organization_id}/domains/{domain_id}/verify_ownership": {
    parameters: __EmptyParameters;
    /**
     * Mark an organization domain's ownership as verified
     * Flips the organization domain's ownership state to verified via the
     * manual override path, bypassing the self-serve TXT DNS challenge. The
     * domain row records strategy=`manual_override` and an
     * `organization_domain.ownership_verified` audit event is emitted with the
     * same strategy.
     * 
     * Idempotent: re-calling on an already-verified domain returns the current
     * ownership state without re-emitting the audit event.
     */
    post: {
      parameters: __Type45;
      responses: {
        200: components["responses"]["OrganizationDomain"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/organization_domains": {
    parameters: __EmptyParameters;
    /**
     * List all organization domains
     * Retrieves a list of all organization domains within the current instance.
     * This endpoint can be used to list all domains across all organizations
     * or filter domains by organization, verification status, enrollment mode, or search query.
     * 
     * The response includes pagination information and details about each domain
     * including its verification status, enrollment mode, and associated counts.
     * 
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * The ID of the organization to filter domains by
           */
          "organization_id"?: string;
          /**
           * Filter by verification status
           */
          "verified"?: "true" | "false";
          /**
           * Filter by enrollment mode. Prefix a value with `-` to exclude it instead
           * (e.g. `-enterprise_sso`). Include and exclude filters can be combined and compose as AND.
           */
          "enrollment_mode"?: Array<(
            "manual_invitation"
            | "automatic_invitation"
            | "automatic_suggestion"
            | "enterprise_sso"
            | "-manual_invitation"
            | "-automatic_invitation"
            | "-automatic_suggestion"
            | "-enterprise_sso"
          )>;
          /**
           * Search domains by name or organization ID.
           * If the query starts with "org_", it will search by exact organization ID match.
           * Otherwise, it performs a case-insensitive partial match on the domain name.
           * 
           * Note: An empty string or whitespace-only value is not allowed and will result in a validation error.
           * 
           */
          "query"?: string;
          /**
           * Filter by exact domain names. Accepts multiple values (e.g. domains=example.com&domains=test.org).
           */
          "domains"?: Array<string>;
          /**
           * Allows to return organization domains in a particular order.
           * At the moment, you can order the returned domains by their `name` or `created_at`.
           * In order to specify the direction, you can use the `+/-` symbols prepended to the property to order by.
           * For example, if you want domains to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied.
           * Defaults to `-created_at`.
           * 
           */
          "order_by"?: string;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OrganizationDomains"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/proxy_checks": {
    parameters: __EmptyParameters;
    /**
     * Verify the proxy configuration for your domain
     * This endpoint can be used to validate that a proxy-enabled domain is operational.
     * It tries to verify that the proxy URL provided in the parameters maps to a functional proxy that can reach the Clerk Frontend API.
     * 
     * You can use this endpoint before you set a proxy URL for a domain. This way you can ensure that switching to proxy-based
     * configuration will not lead to downtime for your instance.
     * 
     * The `proxy_url` parameter allows for testing proxy configurations for domains that don't have a proxy URL yet, or operate on
     * a different proxy URL than the one provided. It can also be used to re-validate a domain that is already configured to work with a proxy.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The ID of the domain that will be updated.
             */
            "domain_id"?: string;
            /**
             * The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk
             */
            "proxy_url"?: string;
          };
        };
      };
      responses: {
        200: components["responses"]["ProxyCheck"];
        400: components["responses"]["ClerkErrors"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/redirect_urls": {
    parameters: __EmptyParameters;
    /**
     * List all redirect URLs
     * Lists all whitelisted redirect_urls for the instance
     */
    get: {
      parameters: __Type30;
      responses: {
        200: components["responses"]["RedirectURL.List"];
      };
    };
    /**
     * Create a redirect URL
     * Create a redirect URL
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`
             */
            "url": string;
          };
        };
      };
      responses: {
        200: components["responses"]["RedirectURL"];
        400: components["responses"]["ClerkErrors"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/redirect_urls/{id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a redirect URL
     * Retrieve the details of the redirect URL with the given ID
     */
    get: {
      parameters: __Type43;
      responses: {
        200: components["responses"]["RedirectURL"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Delete a redirect URL
     * Remove the selected redirect URL from the whitelist of the instance
     */
    delete: {
      parameters: __Type43;
      responses: __Type41;
    };
  };
  "/sign_in_tokens": {
    parameters: __EmptyParameters;
    /**
     * Create sign-in token
     * Creates a new sign-in token and associates it with the given user.
     * By default, sign-in tokens expire in 30 days.
     * You can optionally supply a different duration in seconds using the `expires_in_seconds` property.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/49"];
        };
      };
      responses: {
        200: components["responses"]["SignInToken"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/sign_in_tokens/{sign_in_token_id}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revoke the given sign-in token
     * Revokes a pending sign-in token
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the sign-in token to be revoked
           */
          "sign_in_token_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["SignInToken"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/sign_ups/{id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a sign-up by ID
     * Retrieve the details of the sign-up with the given ID
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the sign-up to retrieve
           */
          "id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type40;
    };
    /**
     * Update a sign-up
     * Update the sign-up with the given ID
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the sign-up to update
           */
          "id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.
             * This will be copied to the resulting user when the sign-up is completed.
             */
            "external_id"?: (string) | null;
            /**
             * If true, the sign-up will be marked as a custom action.
             */
            "custom_action"?: (boolean) | null;
          };
        };
      };
      responses: __Type40;
    };
  };
  "/oauth_applications": {
    parameters: __EmptyParameters;
    /**
     * Get a list of OAuth applications for an instance
     * This request returns the list of OAuth applications for an instance.
     * Results can be paginated using the optional `limit` and `offset` query parameters.
     * The OAuth applications are ordered by descending creation date.
     * Most recent OAuth applications will be returned first.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Allows to return OAuth applications in a particular order.
           * At the moment, you can order the returned OAuth applications by their `created_at` and `name`.
           * In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.
           * For example, if you want OAuth applications to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied. We only support one `order_by` parameter, and if multiple `order_by` parameters are provided, we will only keep the first one. For example,
           * if you pass `order_by=name&order_by=created_at`, we will consider only the first `order_by` parameter, which is `name`. The `created_at` parameter will be ignored in this case.
           */
          "order_by"?: string;
          /**
           * Returns OAuth applications with names that match the given query, via case-insensitive partial match.
           * Also returns the OAuth application whose `client_id` is exactly the given query, which is useful for
           * resolving a `client_id` to the OAuth application `id` required by the read, update and delete endpoints.
           */
          "name_query"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OAuthApplications"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create an OAuth application
     * Creates a new OAuth application with the given name and callback URL for an instance.
     * The callback URL must be a valid URL.
     * All URL schemes are allowed such as `http://`, `https://`, `myapp://`, etc...
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/50"];
        };
      };
      responses: {
        200: components["responses"]["OAuthApplicationWithSecret"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/oauth_applications/{oauth_application_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve an OAuth application by ID
     * Fetches the OAuth application whose ID matches the provided `id` in the path.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the OAuth application
           */
          "oauth_application_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OAuthApplication"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update an OAuth application
     * Updates an existing OAuth application
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the OAuth application to update
           */
          "oauth_application_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The new name of the OAuth application.
             * Max length: 256
             */
            "name"?: (string) | null;
            /**
             * An array of redirect URIs of the new OAuth application
             */
            "redirect_uris"?: (Array<string>) | null;
            /**
             * The new callback URL of the OAuth application
             * @deprecated
             */
            "callback_url"?: (string) | null;
            /**
             * Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.
             */
            "scopes"?: (string) | null;
            /**
             * True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.
             */
            "consent_screen_enabled"?: (boolean) | null;
            /**
             * True to require the Proof Key of Code Exchange (PKCE) flow.
             */
            "pkce_required"?: (boolean) | null;
            /**
             * An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.
             */
            "audience_uri"?: (string) | null;
            /**
             * Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.
             */
            "token_exchange_enabled"?: boolean;
            /**
             * Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.
             */
            "adopt_audience_resource"?: boolean;
            /**
             * True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.
             */
            "device_authorization_grant_enabled"?: (boolean) | null;
            /**
             * If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.
             */
            "public"?: (boolean) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["OAuthApplication"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Delete an OAuth application
     * Deletes the given OAuth application.
     * This is not reversible.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the OAuth application to delete
           */
          "oauth_application_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type33;
    };
  };
  "/oauth_applications/{oauth_application_id}/logo": {
    parameters: __EmptyParameters;
    /**
     * Upload a logo for the OAuth application
     * Set or replace an OAuth application's logo by uploading an image file.
     * This endpoint uses the `multipart/form-data` request content type and accepts a file of image type.
     * The file size cannot exceed 10MB.
     * Only the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.
     */
    put: {
      parameters: {
        path: {
          /**
           * The ID of the OAuth application for which to upload a logo
           */
          "oauth_application_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "multipart/form-data": __externalSchemas["#/x-openapi-content-mapper-projections/51"];
        };
      };
      responses: {
        200: components["responses"]["OAuthApplication"];
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        413: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/oauth_applications/{oauth_application_id}/rotate_secret": {
    parameters: __EmptyParameters;
    /**
     * Rotate the client secret of the given OAuth application
     * Rotates the OAuth application's client secret.
     * When the client secret is rotated, make sure to update it in authorized OAuth clients.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the OAuth application for which to rotate the client secret
           */
          "oauth_application_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OAuthApplicationWithSecret"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/oauth_applications/{oauth_application_id}/revoke_token": {
    parameters: __EmptyParameters;
    /**
     * Revoke an OAuth application token
     * Revoke both OAuth access token and refresh token for the associated grant for the given OAuth application.
     * The request may specify either token.
     * JWT access tokens cannot be revoked.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the OAuth application for which to revoke the token
           */
          "oauth_application_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.
             */
            "token": string;
          };
        };
      };
      responses: {
        /**
         * Token revoked
         */
        204: __Type39;
        400: components["responses"]["ClerkErrors"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/saml_connections": {
    parameters: __EmptyParameters;
    /**
     * Get a list of SAML Connections for an instance
     * Returns the list of SAML Connections for an instance.
     * Results can be paginated using the optional `limit` and `offset` query parameters.
     * The SAML Connections are ordered by descending creation date and the most recent will be returned first.
     * Deprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.
     * @deprecated
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Returns SAML connections that have a name that matches the given query, via case-insensitive partial match.
           */
          "query"?: string;
          /**
           * Sorts organizations memberships by phone_number, email_address, created_at, first_name, last_name or username.
           * By prepending one of those values with + or -,
           * we can choose to sort in ascending (ASC) or descending (DESC) order.
           */
          "order_by"?: string;
          /**
           * Returns SAML connections that have an associated organization ID to the
           * given organizations.
           * For each organization ID, the `+` and `-` can be
           * prepended to the ID, which denote whether the
           * respective organization should be included or
           * excluded from the result set.
           * Accepts up to 100 organization IDs.
           */
          "organization_id"?: Array<string>;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["SAMLConnections"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create a SAML Connection
     * Create a new SAML Connection.
     * Deprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.
     * @deprecated
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": ((Record<"domain", unknown> | unknown[] | string | number | boolean | null) | (Record<"domains", unknown> | unknown[] | string | number | boolean | null)) & ({
            /**
             * The name to use as a label for this SAML Connection
             */
            "name": string;
            /**
             * The domain of your organization. Sign in flows using an email with this domain, will use this SAML Connection.
             * @deprecated
             */
            "domain"?: string;
            /**
             * The domains of your organization. Sign in flows using an email with one of these domains, will use this SAML Connection.
             */
            "domains"?: Array<string>;
            /**
             * The IdP provider of the connection.
             */
            "provider": "saml_custom" | "saml_okta" | "saml_google" | "saml_microsoft";
            /**
             * The Entity ID as provided by the IdP
             */
            "idp_entity_id"?: (string) | null;
            /**
             * The Single-Sign On URL as provided by the IdP
             */
            "idp_sso_url"?: (string) | null;
            /**
             * Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set
             * @deprecated
             */
            "idp_certificate"?: (string) | null;
            /**
             * The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate
             */
            "idp_certificates"?: (
              [string]
              | [string, string]
              | [string, string, string]
              | [string, string, string, string]
              | [string, string, string, string, string]
            );
            /**
             * The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties
             */
            "idp_metadata_url"?: (string) | null;
            /**
             * The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties
             */
            "idp_metadata"?: (string) | null;
            /**
             * The ID of the organization to which users of this SAML Connection will be added
             */
            "organization_id"?: (string) | null;
            /**
             * Define the attribute name mapping between Identity Provider and Clerk's user properties
             */
            "attribute_mapping"?: ({
              "user_id"?: string;
              "email_address"?: string;
              "first_name"?: string;
              "last_name"?: string;
            }) | null;
            /**
             * Enable or deactivate ForceAuthn
             */
            "force_authn"?: boolean;
            /**
             * Configuration for the login_hint sent to the IdP on SSO sign-in
             */
            "login_hint"?: ({
              /**
               * Controls the login_hint sent to the IdP on SSO sign-in
               */
              "mode": "email_address" | "custom_attribute" | "off";
              /**
               * The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute
               */
              "source"?: string;
            }) | null;
          });
        };
      };
      responses: __Type38;
    };
  };
  "/saml_connections/{saml_connection_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a SAML Connection by ID
     * Fetches the SAML Connection whose ID matches the provided `saml_connection_id` in the path.
     * Deprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.
     * @deprecated
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the SAML Connection
           */
          "saml_connection_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["SAMLConnection"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a SAML Connection
     * Updates the SAML Connection whose ID matches the provided `id` in the path.
     * Deprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.
     * @deprecated
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the SAML Connection to update
           */
          "saml_connection_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The name of the new SAML Connection
             */
            "name"?: (string) | null;
            /**
             * The domain to use for the new SAML Connection
             * @deprecated
             */
            "domain"?: (string) | null;
            /**
             * A list of the domains on use for the SAML connection
             */
            "domains"?: (Array<string>) | null;
            /**
             * The Entity ID as provided by the IdP
             */
            "idp_entity_id"?: (string) | null;
            /**
             * The SSO URL as provided by the IdP
             */
            "idp_sso_url"?: (string) | null;
            /**
             * Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set
             * @deprecated
             */
            "idp_certificate"?: (string) | null;
            /**
             * The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate
             */
            "idp_certificates"?: (
              [string]
              | [string, string]
              | [string, string, string]
              | [string, string, string, string]
              | [string, string, string, string, string]
            );
            /**
             * The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them
             */
            "idp_metadata_url"?: (string) | null;
            /**
             * The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties
             */
            "idp_metadata"?: (string) | null;
            /**
             * The ID of the organization to which users of this SAML Connection will be added
             */
            "organization_id"?: (string) | null;
            /**
             * Define the attribute name mapping between Identity Provider and Clerk's user properties
             */
            "attribute_mapping"?: ({
              "user_id"?: string;
              "email_address"?: string;
              "first_name"?: string;
              "last_name"?: string;
            }) | null;
            /**
             * Activate or de-activate the SAML Connection
             */
            "active"?: (boolean) | null;
            /**
             * Controls whether to update the user's attributes in each sign-in
             */
            "sync_user_attributes"?: (boolean) | null;
            /**
             * Allow users with an email address subdomain to use this connection in order to authenticate
             */
            "allow_subdomains"?: (boolean) | null;
            /**
             * Enable or deactivate IdP-initiated flows
             */
            "allow_idp_initiated"?: (boolean) | null;
            /**
             * Enable or deactivate additional identifications
             */
            "disable_additional_identifications"?: (boolean) | null;
            /**
             * Whether this connection supports account linking via organization membership
             */
            "allow_organization_account_linking"?: (boolean) | null;
            /**
             * Enable or deactivate ForceAuthn
             */
            "force_authn"?: boolean;
            /**
             * Configuration for the login_hint sent to the IdP on SSO sign-in
             */
            "login_hint"?: ({
              /**
               * Controls the login_hint sent to the IdP on SSO sign-in
               */
              "mode": "email_address" | "custom_attribute" | "off";
              /**
               * The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute
               */
              "source"?: string;
            }) | null;
            /**
             * When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.
             */
            "consent_verified_domains_deletion"?: (boolean) | null;
          };
        };
      };
      responses: __Type38;
    };
    /**
     * Delete a SAML Connection
     * Deletes the SAML Connection whose ID matches the provided `id` in the path.
     * Deprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.
     * @deprecated
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the SAML Connection to delete
           */
          "saml_connection_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type36;
    };
  };
  "/enterprise_connections": {
    parameters: __EmptyParameters;
    /**
     * List enterprise connections
     * Returns the list of enterprise connections for the instance.
     * Results can be paginated using the optional `limit` and `offset` query parameters.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Filter enterprise connections by organization ID
           */
          "organization_id"?: string;
          /**
           * Filter by active status. If true, only active connections are returned. If false, only inactive connections are returned. If omitted, all connections are returned.
           */
          "active"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["EnterpriseConnections"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create an enterprise connection
     * Create a new enterprise connection.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The display name of the connection
             */
            "name": string;
            /**
             * The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)
             */
            "provider": "saml_custom" | "saml_okta" | "saml_google" | "saml_microsoft" | "oidc_custom" | "oidc_github_enterprise" | "oidc_gitlab";
            /**
             * Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.
             */
            "domains": [string, ...string[]];
            /**
             * Organization ID when the connection is linked to an organization
             */
            "organization_id"?: (string) | null;
            /**
             * Whether this connection supports account linking via organization membership
             */
            "allow_organization_account_linking"?: (boolean) | null;
            /**
             * Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.
             */
            "active"?: (boolean) | null;
            /**
             * SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).
             * Use this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.
             */
            "saml"?: ({
              /**
               * IdP entity ID
               */
              "idp_entity_id"?: (string) | null;
              /**
               * IdP SSO URL
               */
              "idp_sso_url"?: (string) | null;
              /**
               * Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set
               * @deprecated
               */
              "idp_certificate"?: (string) | null;
              /**
               * The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate
               */
              "idp_certificates"?: (
                [string]
                | [string, string]
                | [string, string, string]
                | [string, string, string, string]
                | [string, string, string, string, string]
              );
              /**
               * URL to IdP metadata
               */
              "idp_metadata_url"?: (string) | null;
              /**
               * Raw IdP metadata XML
               */
              "idp_metadata"?: (string) | null;
              /**
               * Attribute mapping for SAML attributes
               */
              "attribute_mapping"?: ({
                "user_id"?: (string) | null;
                "email_address"?: (string) | null;
                "first_name"?: (string) | null;
                "last_name"?: (string) | null;
              }) | null;
              "allow_subdomains"?: (boolean) | null;
              "allow_idp_initiated"?: (boolean) | null;
              "force_authn"?: (boolean) | null;
              /**
               * Configuration for the login_hint sent to the IdP on SSO sign-in
               */
              "login_hint"?: ({
                /**
                 * Controls the login_hint sent to the IdP on SSO sign-in
                 */
                "mode": "email_address" | "custom_attribute" | "off";
                /**
                 * The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute
                 */
                "source"?: string;
              }) | null;
            }) | null;
            /**
             * OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).
             */
            "oidc"?: ({
              /**
               * OIDC client ID
               */
              "client_id"?: (string) | null;
              /**
               * OIDC client secret
               */
              "client_secret"?: (string) | null;
              /**
               * OIDC discovery URL
               */
              "discovery_url"?: (string) | null;
              /**
               * OIDC authorization URL
               */
              "auth_url"?: (string) | null;
              /**
               * OIDC token URL
               */
              "token_url"?: (string) | null;
              /**
               * OIDC userinfo URL
               */
              "user_info_url"?: (string) | null;
              /**
               * Whether PKCE is required (must be true for public clients with no client secret)
               */
              "requires_pkce"?: (boolean) | null;
            }) | null;
            /**
             * Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.
             */
            "custom_attributes"?: Array<__Type37>;
          };
        };
      };
      responses: {
        201: components["responses"]["EnterpriseConnection"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["ClerkErrors"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/enterprise_connections/{enterprise_connection_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve an enterprise connection
     * Fetches the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.
     */
    get: {
      parameters: __Type35;
      responses: {
        200: components["responses"]["EnterpriseConnection"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update an enterprise connection
     * Updates the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.
     * When enabling the connection (setting `active` to true), any existing verified organization domains that match the connection's domains (e.g. used for enrollment modes like automatic invitation) may be deleted so the connection can be enabled.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the enterprise connection to update
           */
          "enterprise_connection_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The display name of the enterprise connection
             */
            "name"?: (string) | null;
            /**
             * Domains associated with the enterprise connection. Values are normalized to lowercase.
             * Empty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).
             */
            "domains"?: (Array<string>) | null;
            /**
             * Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.
             */
            "active"?: (boolean) | null;
            /**
             * Whether to sync user attributes on sign-in
             */
            "sync_user_attributes"?: (boolean) | null;
            /**
             * Whether to disable additional identifications
             */
            "disable_additional_identifications"?: (boolean) | null;
            /**
             * Whether this connection supports account linking via organization membership
             */
            "allow_organization_account_linking"?: (boolean) | null;
            /**
             * Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.
             */
            "organization_id"?: (string) | null;
            /**
             * SAML connection-specific properties. Only applied when the enterprise connection uses SAML.
             * Use this to update IdP configuration, attribute mapping, and other SAML-specific settings.
             */
            "saml"?: ({
              /**
               * Display name of the SAML connection
               */
              "name"?: (string) | null;
              /**
               * IdP entity ID
               */
              "idp_entity_id"?: (string) | null;
              /**
               * IdP SSO URL
               */
              "idp_sso_url"?: (string) | null;
              /**
               * Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set
               * @deprecated
               */
              "idp_certificate"?: (string) | null;
              /**
               * The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate
               */
              "idp_certificates"?: (
                [string]
                | [string, string]
                | [string, string, string]
                | [string, string, string, string]
                | [string, string, string, string, string]
              );
              /**
               * URL to IdP metadata
               */
              "idp_metadata_url"?: (string) | null;
              /**
               * Raw IdP metadata XML
               */
              "idp_metadata"?: (string) | null;
              /**
               * Attribute mapping for SAML attributes
               */
              "attribute_mapping"?: ({
                "user_id"?: (string) | null;
                "email_address"?: (string) | null;
                "first_name"?: (string) | null;
                "last_name"?: (string) | null;
              }) | null;
              "allow_subdomains"?: (boolean) | null;
              "allow_idp_initiated"?: (boolean) | null;
              "force_authn"?: (boolean) | null;
              /**
               * Configuration for the login_hint sent to the IdP on SSO sign-in
               */
              "login_hint"?: ({
                /**
                 * Controls the login_hint sent to the IdP on SSO sign-in
                 */
                "mode": "email_address" | "custom_attribute" | "off";
                /**
                 * The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute
                 */
                "source"?: string;
              }) | null;
            }) | null;
            /**
             * OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).
             */
            "oidc"?: ({
              /**
               * OIDC client ID
               */
              "client_id"?: (string) | null;
              /**
               * OIDC client secret
               */
              "client_secret"?: (string) | null;
              /**
               * OIDC discovery URL
               */
              "discovery_url"?: (string) | null;
              /**
               * OIDC authorization URL
               */
              "auth_url"?: (string) | null;
              /**
               * OIDC token URL
               */
              "token_url"?: (string) | null;
              /**
               * OIDC userinfo URL
               */
              "user_info_url"?: (string) | null;
              /**
               * Whether PKCE is required (must be true for public clients with no client secret)
               */
              "requires_pkce"?: (boolean) | null;
            }) | null;
            /**
             * Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.
             */
            "custom_attributes"?: (Array<__Type37>) | null;
          };
        };
      };
      responses: {
        200: components["responses"]["EnterpriseConnection"];
        400: components["responses"]["ClerkErrors"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Delete an enterprise connection
     * Deletes the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the enterprise connection to delete
           */
          "enterprise_connection_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type36;
    };
  };
  "/enterprise_connections/{enterprise_connection_id}/test_runs": {
    parameters: __EmptyParameters;
    /**
     * List enterprise connection test runs
     * Returns a paginated list of SAML or OIDC debug test runs for an enterprise connection.
     */
    get: {
      parameters: {
        path: __Type34;
        query?: {
          /**
           * Filter test runs by status (may be repeated)
           */
          "status"?: Array<"pending" | "success" | "failed">;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["EnterpriseConnectionTestRuns"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create an enterprise connection test run
     * Returns a short-lived URL that starts the IdP test flow for this connection.
     */
    post: {
      parameters: __Type35;
      responses: {
        200: components["responses"]["EnterpriseConnectionTestRun"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/sso_bypass_allowlist_users": {
    parameters: __EmptyParameters;
    /**
     * List the SSO bypass allowlist
     * Returns the users who may verify an email code instead of reaching their identity provider when
     * enterprise SSO is unreachable.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Restrict the list to the users this enterprise connection serves.
           */
          "enterprise_connection_id"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["SSOBypassAllowlistUsers"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Add a user to the SSO bypass allowlist
     * Puts a user on the allowlist. The request is rejected unless the user holds a verified email
     * address on a domain one of the instance's enterprise connections serves.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The ID of the user to allowlist.
             */
            "user_id": string;
          };
        };
      };
      responses: {
        201: components["responses"]["SSOBypassAllowlistUser"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/sso_bypass_allowlist_users/{userID}": {
    parameters: __EmptyParameters;
    /**
     * Remove a user from the SSO bypass allowlist
     * Removes the user from the allowlist, across every enterprise connection that serves them.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the allowlisted user
           */
          "userID": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type33;
    };
  };
  "/testing_tokens": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a new testing token
     * Retrieve a new testing token.
     */
    post: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["TestingToken"];
      };
    };
  };
  "/agents/tasks": {
    parameters: __EmptyParameters;
    /**
     * Create agent task
     * Create an agent task on behalf of a user.
     * The response contains a URL that, when visited, creates a session for the user.
     * The agent_id is stable per agent_name within an instance. The agent_task_id is unique per call.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/53"];
        };
      };
      responses: {
        200: components["responses"]["AgentTask"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/agents/tasks/{agent_task_id}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revoke agent task
     * Revokes a pending agent task.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the agent task to be revoked.
           */
          "agent_task_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["AgentTask"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/organization_memberships": {
    parameters: __EmptyParameters;
    /**
     * Get a list of all organization memberships within an instance.
     * Retrieves all organization user memberships for the given instance.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Sorts organizations memberships by phone_number, email_address, created_at, first_name, last_name or username.
           * By prepending one of those values with + or -,
           * we can choose to sort in ascending (ASC) or descending (DESC) order.
           */
          "order_by"?: string;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["OrganizationMemberships"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/waitlist_entries": {
    parameters: __EmptyParameters;
    /**
     * List all waitlist entries
     * Retrieve a list of waitlist entries for the instance.
     * Entries are ordered by creation date in descending order by default.
     * Supports filtering by email address or status and pagination with limit and offset parameters.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Filter waitlist entries by `email_address` or `id`
           */
          "query"?: string;
          /**
           * Filter waitlist entries by their status
           */
          "status"?: "pending" | "invited" | "completed" | "rejected";
          /**
           * Specify the order of results. Supported values are:
           * - `created_at`
           * - `email_address`
           * - `invited_at`
           * 
           * Use `+` for ascending or `-` for descending order. Defaults to `-created_at`.
           */
          "order_by"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["WaitlistEntries"];
      };
    };
    /**
     * Create a waitlist entry
     * Creates a new waitlist entry for the given email address.
     * If the email address is already on the waitlist, no new entry will be created and the existing waitlist entry will be returned.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/54"];
        };
      };
      responses: {
        200: components["responses"]["WaitlistEntry"];
        400: components["responses"]["ClerkErrors"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/waitlist_entries/bulk": {
    parameters: __EmptyParameters;
    /**
     * Create multiple waitlist entries
     * Creates multiple waitlist entries for the provided email addresses.
     * You can choose whether to send confirmation emails by setting the `notify` parameter to `true` or `false` for each entry.
     * If the `notify` parameter is omitted, it defaults to `true`.
     * 
     * If an email address is already on the waitlist, no new entry will be created and the existing waitlist entry will be returned.
     * Duplicate email addresses within the same request are not allowed.
     * 
     * This endpoint is limited to a maximum of 50 entries per API call. If you need to add more entries, please make multiple requests.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/55"];
        };
      };
      responses: {
        200: components["responses"]["WaitlistEntry.List"];
        400: components["responses"]["ClerkErrors"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/waitlist_entries/{waitlist_entry_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete a pending waitlist entry
     * Delete a pending waitlist entry.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the waitlist entry to delete
           */
          "waitlist_entry_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        400: components["responses"]["ClerkErrors"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/waitlist_entries/{waitlist_entry_id}/invite": {
    parameters: __EmptyParameters;
    /**
     * Invite a waitlist entry
     * Send an invite to the email address in a waitlist entry.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the waitlist entry to invite
           */
          "waitlist_entry_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/57"];
        };
      };
      responses: __Type32;
    };
  };
  "/waitlist_entries/{waitlist_entry_id}/reject": {
    parameters: __EmptyParameters;
    /**
     * Reject a waitlist entry
     * Reject a waitlist entry.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the waitlist entry to reject
           */
          "waitlist_entry_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type32;
    };
  };
  "/billing/plans": {
    parameters: __EmptyParameters;
    /**
     * List all billing plans
     * Returns a list of all billing plans for the instance. The plans are returned sorted by creation date,
     * with the newest plans appearing first. This includes both free and paid plans. Pagination is supported.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Whether to paginate the results.
           * If true, the results will be paginated.
           * If false, the results will not be paginated.
           */
          "paginated"?: boolean;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Filter plans by payer type
           */
          "payer_type"?: "user" | "org";
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["CommercePlan.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/billing/prices": {
    parameters: __EmptyParameters;
    /**
     * List all billing prices
     * Returns a list of all prices for the instance. The prices are returned sorted by amount ascending,
     * then by creation date descending. This includes both default and custom prices. Pagination is supported.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Whether to paginate the results.
           * If true, the results will be paginated.
           * If false, the results will not be paginated.
           */
          "paginated"?: boolean;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Filter prices by plan ID
           */
          "plan_id"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["BillingPrice.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
    /**
     * Create a custom billing price
     * Creates a custom price for a billing plan. Custom prices allow you to offer different pricing
     * to specific customers while maintaining the same plan structure.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/58"];
        };
      };
      responses: {
        200: components["responses"]["BillingPrice"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/billing/subscription_items": {
    parameters: __EmptyParameters;
    /**
     * List all subscription items
     * Returns a list of all subscription items for the instance. The subscription items are returned sorted by creation date,
     * with the newest appearing first. This includes subscriptions for both users and organizations. Pagination is supported.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Whether to paginate the results.
           * If true, the results will be paginated.
           * If false, the results will not be paginated.
           */
          "paginated"?: boolean;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
          /**
           * Filter subscription items by status
           */
          "status"?: "active" | "ended" | "past_due" | "upcoming" | "free_trial";
          /**
           * Filter subscription items by payer type
           */
          "payer_type"?: "user" | "org";
          /**
           * Filter subscription items by plan ID
           */
          "plan_id"?: string;
          /**
           * Whether to include free plan subscription items
           */
          "include_free"?: boolean;
          /**
           * Search query to filter subscription items
           */
          "query"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["CommerceSubscriptionItem.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/billing/subscription_items/{subscription_item_id}": {
    parameters: __EmptyParameters;
    /**
     * Cancel a subscription item
     * Cancel a specific subscription item. The subscription item can be canceled immediately or at the end of the current billing period.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the subscription item to cancel
           */
          "subscription_item_id": string;
        };
        query?: {
          /**
           * Whether to cancel the subscription immediately (true) or at the end of the current billing period (false, default)
           */
          "end_now"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["CommerceSubscriptionItem"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/billing/subscription_items/{subscription_item_id}/extend_free_trial": {
    parameters: __EmptyParameters;
    /**
     * Extend free trial for a subscription item
     * Extends the free trial period for a specific subscription item to the specified timestamp.
     * The subscription item must be currently in a free trial period, and the plan must support free trials.
     * The timestamp must be in the future and not more than 365 days from the end of the current trial period
     * This operation is idempotent - repeated requests with the same timestamp will not change the trial period.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the subscription item to extend the free trial for
           */
          "subscription_item_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": components["schemas"]["ExtendFreeTrialRequest"];
        };
      };
      responses: {
        200: components["responses"]["CommerceSubscriptionItem-2"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/billing/subscription_items/{subscription_item_id}/price_transition": {
    parameters: __EmptyParameters;
    /**
     * Create a price transition for a subscription item
     * Creates a price transition for the specified subscription item.
     * This may create an upcoming subscription item or activate immediately depending on plan and payer rules.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the subscription item to transition
           */
          "subscription_item_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": components["schemas"]["PriceTransitionRequest"];
        };
      };
      responses: {
        200: components["responses"]["CommercePriceTransition"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        409: components["responses"]["Conflict"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/billing/subscription_items/{subscription_item_id}/discounts": {
    parameters: __EmptyParameters;
    /**
     * Apply a discount to a subscription item
     * Applies an existing discount to a subscription item.
     * Manual application is an override path: self-serve distribution rules are not enforced.
     * At most one active discount is allowed per subscription item; applying a different
     * discount replaces the currently active one. Re-applying the same active discount returns a conflict.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the subscription item to apply the discount to
           */
          "subscription_item_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": components["schemas"]["ApplyCommerceDiscountRequest"];
        };
      };
      responses: __Type31;
    };
  };
  "/billing/subscription_items/{subscription_item_id}/discounts/{discount_id}": {
    parameters: __EmptyParameters;
    /**
     * Remove a discount from a subscription item
     * Removes the active discount from a subscription item.
     * The discount_id must match the subscription item's currently active discount.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the subscription item to remove the discount from
           */
          "subscription_item_id": string;
          /**
           * The ID of the discount to remove
           */
          "discount_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type31;
    };
  };
  "/billing/statements": {
    parameters: __EmptyParameters;
    /**
     * List all billing statements
     * Returns a list of all billing statements for the instance. The statements are returned sorted by creation date,
     * with the newest statements appearing first. Pagination is supported.
     */
    get: {
      parameters: __Type30;
      responses: {
        200: components["responses"]["BillingStatement.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/billing/statements/{statementID}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a billing statement
     * Retrieves the details of a billing statement.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the statement to retrieve.
           */
          "statementID": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["BillingStatement"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/billing/statements/{statementID}/payment_attempts": {
    parameters: __EmptyParameters;
    /**
     * List payment attempts for a billing statement
     * Returns a list of all payment attempts for a specific billing statement. The payment attempts are returned sorted by creation date,
     * with the newest payment attempts appearing first. Pagination is supported.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the statement to retrieve payment attempts for.
           */
          "statementID": string;
        };
        query?: __Type29;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["BillingPaymentAttempt.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        500: components["responses"]["ClerkErrors"];
      };
    };
  };
  "/organization_permissions": {
    parameters: __EmptyParameters;
    /**
     * Get a list of all organization permissions
     * Retrieves all organization permissions for the given instance.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Returns organization permissions with ID, name, or key that match the given query.
           * Uses exact match for permission ID and partial match for name and key.
           */
          "query"?: string;
          /**
           * Allows to return organization permissions in a particular order.
           * At the moment, you can order the returned permissions by their `created_at`, `name`, or `key`.
           * In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.
           * For example, if you want permissions to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           */
          "order_by"?: string;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Permissions"];
        401: components["responses"]["AuthenticationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create a new organization permission
     * Creates a new organization permission for the given instance.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The name of the permission.
             */
            "name": string;
            /**
             * The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.
             */
            "key": string;
            /**
             * A description of the permission.
             */
            "description"?: string;
          };
        };
      };
      responses: {
        200: components["responses"]["Permission"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        402: components["responses"]["PaymentRequired"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/organization_permissions/{permission_id}": {
    parameters: __EmptyParameters;
    /**
     * Get an organization permission
     * Retrieves the details of an organization permission.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the permission to retrieve
           */
          "permission_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Permission"];
        401: components["responses"]["AuthenticationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update an organization permission
     * Updates the properties of an existing organization permission.
     * System permissions cannot be updated.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the permission to update
           */
          "permission_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The name of the permission.
             */
            "name"?: string;
            /**
             * The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.
             */
            "key"?: string;
            /**
             * A description of the permission.
             */
            "description"?: string;
          };
        };
      };
      responses: {
        200: components["responses"]["Permission"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Delete an organization permission
     * Deletes an organization permission.
     * System permissions cannot be deleted.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the permission to delete
           */
          "permission_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type19;
    };
  };
  "/role_sets": {
    parameters: __EmptyParameters;
    /**
     * Get a list of role sets
     * Returns a list of role sets for the instance.
     * Results can be paginated using the optional `limit` and `offset` query parameters.
     * The role sets are ordered by descending creation date by default.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Returns role sets with ID, name, or key that match the given query.
           * Uses exact match for role set ID and partial match for name and key.
           */
          "query"?: string;
          /**
           * Allows to return role sets in a particular order.
           * At the moment, you can order the returned role sets by their `created_at`, `name`, or `key`.
           * In order to specify the direction, you can use the `+/-` symbols prepended in the property to order by.
           * For example, if you want role sets to be returned in descending order according to their `created_at` property, you can use `-created_at`.
           * If you don't use `+` or `-`, then `+` is implied.
           * Defaults to `-created_at`.
           */
          "order_by"?: string;
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `offset`.
           */
          "limit"?: number;
          /**
           * Skip the first `offset` results when paginating.
           * Needs to be an integer greater or equal to zero.
           * To be used in conjunction with `limit`.
           */
          "offset"?: number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["RoleSets"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Create a role set
     * Creates a new role set with the given name and roles.
     * The key must be unique for the instance and start with the 'role_set:' prefix, followed by lowercase alphanumeric characters and underscores only.
     * You must provide at least one role and specify a default role key and creator role key.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The name of the new role set
             */
            "name": string;
            /**
             * A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.
             * If not provided, a key will be generated from the name.
             */
            "key"?: string;
            /**
             * Optional description for the role set
             */
            "description"?: (string) | null;
            /**
             * The key of the role to use as the default role for new organization members.
             * Must be one of the roles in the `roles` array.
             */
            "default_role_key": string;
            /**
             * The key of the role to assign to organization creators.
             * Must be one of the roles in the `roles` array.
             */
            "creator_role_key": string;
            /**
             * The type of the role set. "initial" role sets are the default for new organizations.
             * Only one role set can be "initial" per instance.
             */
            "type"?: "initial" | "custom";
            /**
             * Array of role keys to include in the role set.
             * Must contain at least one role and no more than 10 roles.
             */
            "roles": Array<string>;
          };
        };
      };
      responses: {
        200: components["responses"]["RoleSet"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        402: components["responses"]["PaymentRequired"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/role_sets/{role_set_key_or_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a role set
     * Retrieves an existing role set by its key or ID.
     */
    get: {
      parameters: __Type28;
      responses: {
        200: components["responses"]["RoleSet"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a role set
     * Updates an existing role set.
     * You can update the name, key, description, type, default role, or creator role.
     * All parameters are optional - you can update only the fields you want to change.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The key or ID of the role set to update
           */
          "role_set_key_or_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The new name for the role set
             */
            "name"?: (string) | null;
            /**
             * A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.
             */
            "key"?: (string) | null;
            /**
             * Optional description for the role set
             */
            "description"?: (string) | null;
            /**
             * Set to "initial" to make this the default role set for new organizations.
             * Only one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".
             */
            "type"?: "initial";
            /**
             * The key of the role to use as the default role for new organization members.
             * Must be an existing role in the role set.
             */
            "default_role_key"?: (string) | null;
            /**
             * The key of the role to assign to organization creators.
             * Must be an existing role in the role set.
             */
            "creator_role_key"?: (string) | null;
          };
        };
      };
      responses: __Type26;
    };
  };
  "/role_sets/{role_set_key_or_id}/replace": {
    parameters: __EmptyParameters;
    /**
     * Replace a role set
     * Replaces a role set with another role set. This is functionally equivalent to deleting
     * the role set but allows for atomic replacement with migration support.
     * Organizations using this role set will be migrated to the destination role set.
     */
    post: {
      parameters: {
        path: {
          /**
           * The key or ID of the role set to replace
           */
          "role_set_key_or_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": {
            /**
             * The key of the destination role set
             */
            "dest_role_set_key": string;
            /**
             * Mappings from source role keys to destination role keys.
             * Required if members have roles that need to be reassigned.
             */
            "reassignment_mappings"?: (components["schemas"]["ReassignmentMappings"]);
          };
        };
      };
      responses: {
        200: components["responses"]["DeletedObject"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/role_sets/{role_set_key_or_id}/roles": {
    parameters: __EmptyParameters;
    /**
     * Add roles to a role set
     * Adds one or more roles to an existing role set.
     * You can optionally update the default role or creator role when adding new roles.
     */
    post: {
      parameters: __Type28;
      requestBody: {
        content: {
          "application/json": {
            /**
             * Array of role keys to add to the role set.
             * Must contain at least one role and no more than 10 roles.
             */
            "role_keys": Array<string>;
            /**
             * Optionally update the default role to one of the newly added roles.
             */
            "default_role_key"?: string;
            /**
             * Optionally update the creator role to one of the newly added roles.
             */
            "creator_role_key"?: string;
          };
        };
      };
      responses: __Type26;
    };
  };
  "/role_sets/{role_set_key_or_id}/roles/replace": {
    parameters: __EmptyParameters;
    /**
     * Replace a role in a role set
     * Replaces a role in a role set with another role. This atomically removes
     * the source role and reassigns any members to the destination role.
     */
    post: {
      parameters: __Type28;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The key of the role to remove from the role set
             */
            "role_key": string;
            /**
             * The key of the role to reassign members to
             */
            "to_role_key": string;
          };
        };
      };
      responses: __Type26;
    };
  };
  "/logs": {
    parameters: __EmptyParameters;
    /**
     * List all logs
     * Returns a list of logs for the authenticated instance.
     * 
     * Use it to find specific events, such as one user's failed sign-ins or
     * every event in a trace. Narrow the search with filters and a time range
     * (`event_time_after` and `event_time_before`), and stop paginating once
     * you have what you need. Syncing or exporting logs through this endpoint
     * isn't allowed; use log drains, part of the Enterprise plan, instead.
     * 
     * Results are paginated with cursors. The `next_page_status` field in the
     * cursor object says whether more results exist:
     * - `"true"`: more results are available. Pass `starting_after` to get the
     *   next page.
     * - `"unknown"`: to keep latency predictable, the server read only part of
     *   the time range, reported as `searched_from` and `searched_to`. More
     *   matches may exist in the rest of the range; pass `starting_after` to
     *   keep searching.
     * - `"false"`: no more results exist within the requested range.
     * 
     * Results never go back further than the plan's log retention.
     * `retention_floor` in the cursor object is the oldest timestamp the plan
     * can return. `retention_limit_reached` is `true` when `next_page_status`
     * is `"false"` because the search ended at that floor, either because
     * `event_time_after` asked for older events or because it was omitted.
     */
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `starting_after` or `ending_before`.
           * At most 100 in the grouped view (the default), and up to 500 with `view=flat`.
           */
          "limit"?: number;
          /**
           * A cursor for pagination. Provide the starting_after cursor from a previous response to fetch the next page.
           */
          "starting_after"?: string;
          /**
           * A cursor for pagination. Provide the ending_before cursor from a previous response to fetch the previous page.
           * Only with `view=flat`, since the grouped view only pages forward.
           */
          "ending_before"?: string;
          /**
           * Filter logs by subject: the ID of the resource the event is about,
           * such as a user, an organization, or the instance when nothing more
           * specific applies.
           */
          "subject"?: string;
          /**
           * Filter logs by actor: the ID of whoever triggered the event, such as
           * a user, a Clerk Dashboard user, an instance key, or an API key. In
           * an impersonated session, the actor is the impersonated user.
           */
          "actor"?: string;
          /**
           * Filter logs to events involving one user, as either the actor or
           * the subject. Takes the user's ID.
           * 
           * Returns a 422 if the value is not a user ID (use `identifier` to
           * filter by email address, phone number, username, or web3 wallet) or
           * if `actor`, `subject`, or `identifier` is also set.
           */
          "user_id"?: string;
          /**
           * Filter logs to events where the user is the actor or the subject.
           * Takes an identifier associated with a user: an email address, phone
           * number, username, or web3 wallet.
           * 
           * The value must exactly match an identifier stored on a user; it is
           * not a partial or fuzzy match. Verification status is not considered,
           * so an identifier associated with several users matches events for
           * all of them. If it is associated with no user in the instance, the
           * response is an empty page, not an error.
           * 
           * Returns a 422 if the value is a user ID (use `user_id` instead) or
           * if `actor`, `subject`, or `user_id` is also set.
           */
          "identifier"?: string;
          /**
           * Filter logs by trace ID (32 hex characters).
           */
          "trace_id"?: string;
          /**
           * Filter logs by event type (e.g., `sign_in.completed`). A trailing
           * `*` matches an event-type family by prefix (e.g. `sign_in.*`
           * matches `sign_in.created`, `sign_in.completed`, ...); the wildcard
           * is only allowed as the last character.
           */
          "type"?: string;
          /**
           * Filter logs by client ID.
           */
          "client_id"?: string;
          /**
           * Filter logs to events produced by one session: the session that was
           * authenticated on the request behind the event.
           * 
           * This is the acting session, not the session an event is about. A
           * sign-in creates a session on a request that had none, so
           * `session.created` carries no `session_id` and names the new session
           * in its payload instead. Use `payload_filter[session_id]` with a
           * `type` to filter on that.
           * 
           * Events with no authenticated session behind them, such as sign-in,
           * sign-up and verification requests, or anything originating from the
           * Backend API or a background job, carry no `session_id` and never
           * match.
           */
          "session_id"?: string;
          /**
           * Filter logs by impersonator user ID.
           */
          "impersonator_user_id"?: string;
          /**
           * Filter logs by the client IP address recorded on the event.
           */
          "ip_address"?: string;
          /**
           * Exact-match filters on event payload fields, keyed by the field's
           * dot-path: `payload_filter[user_id]=user_123` or
           * `payload_filter[captcha_attempt_payload.provider]=turnstile`.
           * 
           * Requires `type`. Fields are validated against the payload schema of
           * that event type (discoverable via `GET /logs/schemas`); for a
           * trailing-`*` type the valid fields are those common to every
           * matching event type. An unknown field returns a 422 listing the
           * allowed fields.
           * 
           * One value per field — repeating a field is a 422. Values must parse
           * as the field's type (a non-numeric value against an integer field
           * is a 422) and match exactly; an event whose payload lacks the field
           * never matches. At most 10 filters per request, paths at most 4
           * segments deep, values at most 256 characters.
           * 
           * Payload filters join the same `filter_match` group as the string
           * filters above.
           */
          "payload_filter"?: Record<string, string>;
          /**
           * Comma-separated payload field dot-paths to include per returned
           * log: `payload_fields=user_id,strategy`. Requires `type`, and the
           * fields are validated against that event type's payload schema the
           * same way as `payload_filter` (with the same caps).
           * 
           * Each returned log gains a `payload` object containing only the
           * requested fields, keyed by their dot-paths, with fields absent
           * from an event's payload omitted. Without this parameter, list
           * responses carry no `payload` key.
           * 
           * Not allowed together with `filter_match=any`: the fields are
           * validated against `type`'s schema, and with `any` the type filter
           * no longer constrains every returned row.
           */
          "payload_fields"?: string;
          /**
           * Controls how `subject`, `type`, `actor`, `user_id`, `identifier`,
           * `trace_id`, `client_id`, `session_id`, `impersonator_user_id`,
           * `ip_address`, and `payload_filter` entries
           * are combined: `all` (default) requires every supplied filter to
           * match; `any` returns events that match at least one of the
           * supplied filters. `event_time_after` and `event_time_before` are
           * always ANDed with the (possibly OR-ed) string filter group.
           */
          "filter_match"?: "all" | "any";
          /**
           * Sets a lower time boundary for the query (Unix timestamp in milliseconds).
           * Only events on or after this timestamp are eligible to be returned.
           * 
           * This parameter constrains the search range but does not guarantee that
           * every matching event within the range is returned in a single response.
           * The server may use an internal time window smaller than the requested range
           * to keep query latency predictable. When this happens, `next_page_status`
           * will be `"unknown"` and a continuation cursor is provided so the caller
           * can paginate through the full range. The window that was actually read
           * is reported as `searched_from` and `searched_to`.
           */
          "event_time_after"?: number;
          /**
           * Sets an upper time boundary for the query (Unix timestamp in milliseconds).
           * Only events on or before this timestamp are eligible to be returned.
           * 
           * This parameter constrains the search range but does not guarantee that
           * every matching event within the range is returned in a single response.
           * The server may use an internal time window smaller than the requested range
           * to keep query latency predictable. When this happens, `next_page_status`
           * will be `"unknown"` and a continuation cursor is provided so the caller
           * can paginate through the full range.
           */
          "event_time_before"?: number;
          /**
           * Deprecated. This parameter has no effect.
           * @deprecated
           */
          "end_user_facing_only"?: boolean;
          /**
           * `grouped`, the default, lists each event group (a flow such as a
           * sign-in) as a single item, next to the logs that belong to no
           * group, newest first: a group sorts by when it started, a log by
           * when it happened. Groups and logs are told apart by `object`.
           * `flat` lists every log on its own.
           * 
           * Parameters that only work in one view are rejected with a 422
           * rather than ignored:
           * - The grouped view only pages forward: `ending_before` is not
           *   allowed, and `starting_after` takes only a cursor from a grouped
           *   page.
           * - The flat list takes only flat cursors.
           * - `group_type` and `status` aren't allowed with `view=flat`.
           * - The grouped view takes a `limit` of at most 100, since each group
           *   brings its first logs along.
           * 
           * In the grouped view, event filters keep the groups with at least
           * one matching log, each group lists only its matching logs, and time
           * filters pick groups by when they started.
           */
          "view"?: "flat" | "grouped";
          /**
           * Not allowed with `view=flat`. Group types to keep, e.g. `sign_in`,
           * repeated for several (`group_type=sign_in&group_type=sign_up`).
           * Drops the logs outside any group.
           */
          "group_type"?: Array<string>;
          /**
           * Not allowed with `view=flat`. Group statuses to keep, e.g. `failed`,
           * repeated for several (`status=failed&status=completed`). Keeps only
           * groups with one of those statuses and drops the logs outside any
           * group. A status is `completed`, `failed` or `abandoned`. A group
           * that is still going has no status and never matches.
           */
          "status"?: Array<string>;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Log.List"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
        429: components["responses"]["TooManyRequests"];
        /**
         * Application log storage is not configured or is temporarily unavailable.
         */
        503: __Type25;
      };
    };
  };
  "/logs/schemas": {
    parameters: __EmptyParameters;
    /**
     * Retrieve the payload schema of a log event type
     * Returns the payload schema of a log event type: which fields its
     * payload carries, addressed by the dot-paths that the `payload_filter`
     * and `payload_fields` parameters of the list endpoint accept.
     * 
     * `type` accepts a concrete event type (`sign_in.completed`), a
     * trailing-`*` wildcard (`sign_in.*`), or a bare family name (`sign_in`,
     * normalized to `sign_in.*` when no concrete type matches — the
     * response's `event_type`
     * echoes the normalized form). For wildcard lookups the fields are the
     * intersection across every matching event type, and `matched_event_types`
     * lists what the intersection was computed over; per-type metadata
     * (description, severity, docs_group) is present only for concrete types.
     */
    get: {
      parameters: {
        path?: never;
        query: {
          /**
           * The event type to describe: concrete (`sign_in.completed`),
           * trailing-`*` wildcard (`sign_in.*`), or bare family name
           * (`sign_in`). Unknown types return a 422. A bare `*` is not
           * accepted; to list every event type, use `GET /logs/types`.
           */
          "type": string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Log.Schema"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
        429: components["responses"]["TooManyRequests"];
      };
    };
  };
  "/logs/types": {
    parameters: __EmptyParameters;
    /**
     * List all log event types
     * Returns every event type the instance can see in its logs, each with
     * its payload schema, sorted by `event_type`. Each entry is the same as
     * the response of `GET /logs/schemas` for that type.
     * 
     * Use it to discover the values that the `type` parameter of the list
     * endpoint accepts, and the payload fields each one carries. The list is
     * not paginated. Event types whose logs are enabled per instance (such as
     * `sms.*` and `email.*`) are listed only once enabled.
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["Log.TypeList"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        429: components["responses"]["TooManyRequests"];
      };
    };
  };
  "/logs/groups/{group_id}/events": {
    parameters: __EmptyParameters;
    /**
     * List an event group's logs
     * Returns the log entries of one event group past the ones a grouped
     * page of `GET /logs` includes, oldest first, for loading
     * more of a group. Accepts the same event filters as listing logs, so a
     * filtered page keeps loading only matching events.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the event group, e.g. a sign-in ID.
           */
          "group_id": string;
        };
        query?: {
          /**
           * When the group started (Unix timestamp in milliseconds), the
           * `started_at` of the group item. Optional: when omitted, it is
           * looked up from `group_id`, and a group that can't be found or is
           * past the retention window returns a 404.
           */
          "started_at"?: number;
          /**
           * Applies a limit to the number of results returned.
           */
          "limit"?: number;
          /**
           * The group's `events_cursor` from the grouped view, or the
           * `starting_after` cursor this endpoint returned. Only forward
           * pagination is supported.
           */
          "starting_after"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Log.List"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
        429: components["responses"]["TooManyRequests"];
        /**
         * Application log storage is not configured or is temporarily unavailable.
         */
        503: __Type25;
      };
    };
  };
  "/logs/{event_time_and_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a single log
     * Returns a single log entry by its composite key ({event_time_ms}:{event_id}).
     * Unlike the list endpoint, this returns the full payload for the event.
     */
    get: {
      parameters: {
        path: {
          /**
           * Composite identifier in the format `{event_time_ms}:{event_id}`, where
           * `event_time_ms` is the event timestamp as a Unix timestamp in milliseconds
           * and `event_id` is the UUID of the event.
           */
          "event_time_and_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Log.Read"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        429: components["responses"]["TooManyRequests"];
      };
    };
  };
  "/scim_directories": {
    parameters: __EmptyParameters;
    /**
     * List all directories
     * Returns a list of all directories for the instance.
     */
    get: {
      parameters: __Type21;
      responses: {
        200: components["responses"]["SCIMDirectory.List"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
      };
    };
    /**
     * Create a directory
     * Create a new directory for the instance.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The ID of the enterprise connection to associate with this directory.
             */
            "enterprise_connection_id": string;
            /**
             * A human-friendly name for the directory.
             */
            "name"?: string;
            /**
             * The identity provider for this directory.
             */
            "provider": string;
            /**
             * Optional SCIM group to organization role mappings to create with the directory.
             */
            "group_role_mappings"?: Array<{
              /**
               * The SCIM group ID from the identity provider.
               */
              "scim_group_id": string;
              /**
               * Optional display name for the SCIM group.
               */
              "scim_group_display_name"?: string;
              /**
               * The organization role ID to assign to members of the SCIM group.
               */
              "role_id": string;
              /**
               * The precedence for this mapping. If omitted, precedence is assigned by array order.
               */
              "precedence"?: number;
            }>;
          };
        };
      };
      responses: {
        200: components["responses"]["SCIMDirectory"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/scim_directories/{scim_directory_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a directory
     * Returns the details of a directory.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the directory to retrieve
           */
          "scim_directory_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["SCIMDirectory"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a directory
     * Updates a directory.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the directory to update
           */
          "scim_directory_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * A human-friendly name for the directory.
             */
            "name"?: string;
            /**
             * Whether the directory is enabled.
             */
            "enabled"?: boolean;
            /**
             * Pause or resume syncing. Pausing rejects provisioning requests and skips scheduled
             * syncs while keeping the organization memberships the directory granted, so sync picks
             * up where it left off. Disabling removes them instead.
             */
            "paused"?: boolean;
            /**
             * The identity provider for this directory.
             */
            "provider"?: string;
            /**
             * Attribute-to-SCIM-path entries to merge into the directory's attribute mapping.
             * Set a key to `null` to remove it from the mapping.
             */
            "attribute_mapping"?: Record<string, (string) | null>;
            /**
             * Whether group-to-role mapping is enabled for this directory.
             */
            "group_role_mapping_enabled"?: boolean;
          };
        };
      };
      responses: {
        200: components["responses"]["SCIMDirectory"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Delete a directory
     * Deletes a directory and stops provisioning for it. SCIM requests authenticated
     * with the directory's API key are rejected afterwards.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the directory to delete
           */
          "scim_directory_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type19;
    };
  };
  "/scim_directories/{scim_directory_id}/rotate_api_key": {
    parameters: __EmptyParameters;
    /**
     * Rotate a directory's API key
     * Generates a new API key for the directory and returns it in the `api_key` field.
     * This is the only way to obtain the key after creation, so make sure to update it in
     * your identity provider. The previous key remains valid for a short grace period before
     * it expires.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the directory whose API key to rotate
           */
          "scim_directory_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["SCIMDirectory"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/scim_directories/{scim_directory_id}/group_role_mappings": {
    parameters: __EmptyParameters;
    /**
     * List SCIM group role mappings
     * Returns the list of SCIM group to organization role mappings for a directory, ordered by precedence.
     */
    get: {
      parameters: __Type23;
      responses: {
        200: components["responses"]["SCIMGroupRoleMapping.List"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Create a SCIM group role mapping
     * Creates a new SCIM group to organization role mapping for a directory.
     * Mappings can be created while group role mapping is disabled on the
     * directory, but they only take effect once it is enabled.
     */
    post: {
      parameters: __Type23;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The SCIM group ID from the identity provider.
             */
            "scim_group_id": string;
            /**
             * The ID of the organization role to assign to members of the SCIM group.
             */
            "role_id": string;
            /**
             * The precedence for this mapping. Lower values take priority when a user belongs
             * to multiple mapped groups. If omitted, the mapping is appended with the
             * next-highest precedence.
             */
            "precedence"?: number;
          };
        };
      };
      responses: {
        200: components["responses"]["SCIMGroupRoleMapping"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Replace SCIM group role mappings
     * Replaces the entire set of SCIM group role mappings for a directory. The position of
     * each item in the `mappings` array determines its precedence (the first item gets
     * precedence 1). Passing an empty array removes all mappings. Mappings can be replaced
     * while group role mapping is disabled on the directory, but they only take effect once
     * it is enabled.
     */
    put: {
      parameters: __Type23;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The desired set of mappings. Array order sets precedence (1-indexed). An empty array clears all mappings.
             */
            "mappings": Array<{
              /**
               * The SCIM group ID from the identity provider.
               */
              "scim_group_id": string;
              /**
               * The ID of the organization role to assign to members of the SCIM group.
               */
              "role_id": string;
            }>;
          };
        };
      };
      responses: {
        200: components["responses"]["SCIMGroupRoleMapping.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/scim_directories/{scim_directory_id}/group_role_mappings/{mapping_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete a SCIM group role mapping
     * Deletes a single SCIM group role mapping. Mappings can be deleted while group role
     * mapping is disabled on the directory, but the change only takes effect once it is
     * enabled.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the directory.
           */
          "scim_directory_id": string;
          /**
           * The ID of the SCIM group role mapping to delete.
           */
          "mapping_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["SCIMGroupRoleMapping.Deleted"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/directories": {
    parameters: __EmptyParameters;
    /**
     * List all directories
     * Returns a list of all directories for the instance.
     */
    get: {
      parameters: __Type21;
      responses: {
        200: components["responses"]["Directory.List"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
      };
    };
    /**
     * Create a directory
     * Create a new directory for the instance.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "application/json": {
            /**
             * The ID of the enterprise connection to associate with this directory.
             */
            "enterprise_connection_id": string;
            /**
             * A human-friendly name for the directory.
             */
            "name"?: string;
            /**
             * The identity provider for this directory.
             */
            "provider": string;
            /**
             * Optional directory group to organization role mappings to create with the directory.
             */
            "group_role_mappings"?: Array<{
              /**
               * The group ID from the identity provider. Exactly one of `directory_group_id` or `scim_group_id` is required.
               */
              "directory_group_id"?: string;
              /**
               * The legacy name for `directory_group_id`. Send either one, or both with the same value; sending both with different values is rejected.
               */
              "scim_group_id"?: string;
              /**
               * Optional display name for the group.
               */
              "directory_group_display_name"?: string;
              /**
               * The legacy name for `directory_group_display_name`. Send either one, or both with the same value; sending both with different values is rejected.
               */
              "scim_group_display_name"?: string;
              /**
               * The organization role ID to assign to members of the group.
               */
              "role_id": string;
              /**
               * The precedence for this mapping. If omitted, precedence is assigned by array order.
               */
              "precedence"?: number;
            }>;
          };
        };
      };
      responses: {
        200: components["responses"]["Directory"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/directories/{directory_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a directory
     * Returns the details of a directory.
     */
    get: {
      parameters: {
        path: {
          /**
           * The ID of the directory to retrieve
           */
          "directory_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Directory"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Update a directory
     * Updates a directory.
     */
    patch: {
      parameters: {
        path: {
          /**
           * The ID of the directory to update
           */
          "directory_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            /**
             * A human-friendly name for the directory.
             */
            "name"?: string;
            /**
             * Whether the directory is enabled.
             */
            "enabled"?: boolean;
            /**
             * Pause or resume syncing. Pausing rejects provisioning requests and skips scheduled
             * syncs while keeping the organization memberships the directory granted, so sync picks
             * up where it left off. Disabling removes them instead.
             */
            "paused"?: boolean;
            /**
             * The identity provider for this directory.
             */
            "provider"?: string;
            /**
             * Attribute-to-directory-path entries to merge into the directory's attribute mapping.
             * Set a key to `null` to remove it from the mapping.
             */
            "attribute_mapping"?: Record<string, (string) | null>;
            /**
             * Whether group-to-role mapping is enabled for this directory.
             */
            "group_role_mapping_enabled"?: boolean;
          };
        };
      };
      responses: {
        200: components["responses"]["Directory"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Delete a directory
     * Deletes a directory and stops provisioning for it. Provisioning requests authenticated
     * with the directory's API key are rejected afterwards.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the directory to delete
           */
          "directory_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: __Type19;
    };
  };
  "/directories/{directory_id}/rotate_api_key": {
    parameters: __EmptyParameters;
    /**
     * Rotate a directory's API key
     * Generates a new API key for the directory and returns it in the `api_key` field.
     * This is the only way to obtain the key after creation, so make sure to update it in
     * your identity provider. The previous key remains valid for a short grace period before
     * it expires.
     */
    post: {
      parameters: {
        path: {
          /**
           * The ID of the directory whose API key to rotate
           */
          "directory_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Directory"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/directories/{directory_id}/groups": {
    parameters: __EmptyParameters;
    /**
     * List directory groups
     * Returns the groups available in a directory, as reported by the identity provider,
     * using cursor-based pagination.
     */
    get: {
      parameters: {
        path: __Type16;
        query?: {
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `starting_after` or `ending_before`.
           */
          "limit"?: number;
          /**
           * A cursor for pagination. Provide the `starting_after` cursor from a previous response to fetch the next page.
           */
          "starting_after"?: string;
          /**
           * A cursor for pagination. Provide the `ending_before` cursor from a previous response to fetch the previous page.
           */
          "ending_before"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DirectoryGroup.List"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/directories/{directory_id}/groups/{group_id}": {
    parameters: __EmptyParameters;
    /**
     * Retrieve a directory group
     * Returns one group of the directory, as reported by the identity provider.
     * Responds with 404 once the identity provider has deleted the group.
     */
    get: {
      parameters: {
        path: __Type18;
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DirectoryGroup"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/directories/{directory_id}/groups/{group_id}/members": {
    parameters: __EmptyParameters;
    /**
     * List directory group members
     * Returns the members of a group, as reported by the identity provider, using cursor-based pagination.
     * Each member carries the Clerk user it is linked to, or null until that user has been provisioned.
     */
    get: {
      parameters: {
        path: __Type18;
        query?: {
          /**
           * Applies a limit to the number of results returned.
           * Can be used for paginating the results together with `starting_after`.
           */
          "limit"?: number;
          /**
           * A cursor for pagination. Provide the `starting_after` cursor from a previous response to fetch the next page.
           */
          "starting_after"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DirectoryGroupMember.List"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/directories/{directory_id}/group_role_mappings": {
    parameters: __EmptyParameters;
    /**
     * List directory group role mappings
     * Returns the list of directory group to organization role mappings for a directory, ordered by precedence.
     */
    get: {
      parameters: __Type17;
      responses: {
        200: components["responses"]["DirectoryGroupRoleMapping.List"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
    /**
     * Create a directory group role mapping
     * Creates a new directory group to organization role mapping for a directory.
     * Mappings can be created while group role mapping is disabled on the
     * directory, but they only take effect once it is enabled.
     */
    post: {
      parameters: __Type17;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The group ID from the identity provider. Exactly one of `directory_group_id` or `scim_group_id` is required.
             */
            "directory_group_id"?: string;
            /**
             * The legacy name for `directory_group_id`. Send either one, or both with the same value; sending both with different values is rejected.
             */
            "scim_group_id"?: string;
            /**
             * The ID of the organization role to assign to members of the group.
             */
            "role_id": string;
            /**
             * The precedence for this mapping. Lower values take priority when a user belongs
             * to multiple mapped groups. If omitted, the mapping is appended with the
             * next-highest precedence.
             */
            "precedence"?: number;
          };
        };
      };
      responses: {
        200: components["responses"]["DirectoryGroupRoleMapping"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
    /**
     * Replace directory group role mappings
     * Replaces the entire set of directory group role mappings for a directory. The position of
     * each item in the `mappings` array determines its precedence (the first item gets
     * precedence 1). Passing an empty array removes all mappings. Mappings can be replaced
     * while group role mapping is disabled on the directory, but they only take effect once
     * it is enabled.
     */
    put: {
      parameters: __Type17;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The desired set of mappings. Array order sets precedence (1-indexed). An empty array clears all mappings.
             */
            "mappings": Array<{
              /**
               * The group ID from the identity provider. Exactly one of `directory_group_id` or `scim_group_id` is required.
               */
              "directory_group_id"?: string;
              /**
               * The legacy name for `directory_group_id`. Send either one, or both with the same value; sending both with different values is rejected.
               */
              "scim_group_id"?: string;
              /**
               * The ID of the organization role to assign to members of the group.
               */
              "role_id": string;
            }>;
          };
        };
      };
      responses: {
        200: components["responses"]["DirectoryGroupRoleMapping.List"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
        422: components["responses"]["UnprocessableEntity"];
      };
    };
  };
  "/directories/{directory_id}/group_role_mappings/{mapping_id}": {
    parameters: __EmptyParameters;
    /**
     * Delete a directory group role mapping
     * Deletes a single directory group role mapping. Mappings can be deleted while group role
     * mapping is disabled on the directory, but the change only takes effect once it is
     * enabled.
     */
    delete: {
      parameters: {
        path: {
          /**
           * The ID of the directory.
           */
          "directory_id": string;
          /**
           * The ID of the directory group role mapping to delete.
           */
          "mapping_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["DirectoryGroupRoleMapping.Deleted"];
        400: components["responses"]["ClerkErrors"];
        401: components["responses"]["AuthenticationInvalid"];
        403: components["responses"]["AuthorizationInvalid"];
        404: components["responses"]["ResourceNotFound"];
      };
    };
  };
  "/admin_portal_link_tokens": {
    parameters: __EmptyParameters;
    /**
     * Create an Admin Portal Link Token
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/60"];
        };
      };
      responses: {
        /**
         * 201 Created
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": {
              "object": "admin_portal_link_token";
              "id": string;
              /**
               * The origin-level admin_portal_link this token was issued for.
               */
              "admin_portal_link_id": string;
              "instance_id": string;
              /**
               * Optional. Present only when the link is scoped to an existing org.
               */
              "organization_id": (string) | null;
              /**
               * Optional opaque reference to the IT contact associated with this link.
               */
              "it_contact_id": (string) | null;
              /**
               * Caller-provided scopes for this token.
               */
              "scopes": (Array<string>) | null;
              /**
               * The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.
               */
              "token": string;
              "revoked": boolean;
              "revocation_reason": (string) | null;
              "expired": boolean;
              /**
               * The timestamp for when the token will expire, in milliseconds.
               */
              "expiration": (number) | null;
              /**
               * The timestamp for when the token was created, in milliseconds.
               */
              "created_at": number;
              /**
               * The timestamp for when the token was last updated, in milliseconds.
               */
              "updated_at": number;
            };
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 401 Unauthorized
         */
        401: __Type6;
        /**
         * 403 Forbidden
         */
        403: __Type6;
        /**
         * 409 Conflict
         */
        409: __Type6;
      };
    };
  };
  "/admin_portal_link_tokens/{adminPortalLinkTokenID}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revoke an Admin Portal Link Token
     */
    post: {
      parameters: {
        path: {
          "adminPortalLinkTokenID": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: __Type9;
      responses: {
        /**
         * 200 OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": {
              "object": "admin_portal_link_token";
              "id": string;
              /**
               * The origin-level admin_portal_link this token was issued for.
               */
              "admin_portal_link_id": string;
              "instance_id": string;
              /**
               * Optional. Present only when the link is scoped to an existing org.
               */
              "organization_id": (string) | null;
              /**
               * Optional opaque reference to the IT contact associated with this link.
               */
              "it_contact_id": (string) | null;
              /**
               * Caller-provided scopes for this token.
               */
              "scopes": (Array<string>) | null;
              "revoked": boolean;
              "revocation_reason": (string) | null;
              "expired": boolean;
              /**
               * The timestamp for when the token will expire, in milliseconds.
               */
              "expiration": (number) | null;
              /**
               * The timestamp for when the token was created, in milliseconds.
               */
              "created_at": number;
              /**
               * The timestamp for when the token was last updated, in milliseconds.
               */
              "updated_at": number;
            };
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 401 Unauthorized
         */
        401: __Type6;
        /**
         * 403 Forbidden
         */
        403: __Type6;
        /**
         * 404 Not Found
         */
        404: __Type6;
      };
    };
  };
  "/api_keys": {
    parameters: __EmptyParameters;
    /**
     * Create an API Key
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/61"];
        };
      };
      responses: {
        /**
         * 200 OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": {
              "object": "api_key";
              "id": string;
              "type": string;
              "subject": string;
              "name": string;
              "description"?: (string) | null;
              "claims": unknown;
              "scopes": Array<string>;
              "secret": string;
              "revoked": boolean;
              "revocation_reason": (string) | null;
              "expired": boolean;
              /**
               * The timestamp for when the API key will expire, in milliseconds
               */
              "expiration": (number) | null;
              "created_by": (string) | null;
              /**
               * The timestamp for when the API key was last used, in milliseconds
               */
              "last_used_at": (number) | null;
              /**
               * The timestamp for when the API key was created, in milliseconds
               */
              "created_at": number;
              /**
               * The timestamp for when the API key was last updated, in milliseconds
               */
              "updated_at": number;
            };
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 409 Conflict
         */
        409: __Type6;
      };
    };
    /**
     * Get API Keys
     */
    get: {
      parameters: {
        path?: never;
        query: {
          "type"?: string;
          "subject": string;
          "include_invalid"?: "true" | "false";
          "limit"?: number;
          "offset"?: (number) | null;
          "query"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": {
              "data": Array<__Type10>;
              "total_count": number;
            };
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 404 Not Found
         */
        404: __Type6;
      };
    };
  };
  "/api_keys/{apiKeyID}": {
    parameters: __EmptyParameters;
    /**
     * Get an API Key by ID
     */
    get: {
      parameters: __Type15;
      responses: __Type13;
    };
    /**
     * Update an API Key
     */
    patch: {
      parameters: __Type15;
      requestBody: {
        content: {
          "application/json": {
            "claims"?: unknown;
            "scopes"?: Array<string>;
            "description"?: (string) | null;
            "subject"?: string;
            "seconds_until_expiration"?: (number) | null;
          };
        };
      };
      responses: __Type13;
    };
    /**
     * Delete an API Key
     */
    delete: {
      parameters: __Type15;
      responses: {
        /**
         * 200 OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": {
              "id": string;
              "object": "api_key";
              "deleted": true;
            };
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 404 Not Found
         */
        404: __Type6;
      };
    };
  };
  "/api_keys/{apiKeyID}/secret": {
    parameters: __EmptyParameters;
    /**
     * Get an API Key Secret
     */
    get: {
      parameters: __Type15;
      responses: {
        /**
         * 200 OK
         */
        200: {
          headers: __ResponseHeaders;
          content: __Type14;
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 404 Not Found
         */
        404: __Type6;
      };
    };
  };
  "/api_keys/{apiKeyID}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revoke an API Key
     */
    post: {
      parameters: __Type15;
      requestBody: __Type9;
      responses: __Type13;
    };
  };
  "/api_keys/verify": {
    parameters: __EmptyParameters;
    /**
     * Verify an API Key
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: __Type14;
      };
      responses: __Type13;
    };
  };
  "/m2m_tokens": {
    parameters: __EmptyParameters;
    /**
     * Create a M2M Token
     * Creates a new M2M Token. Must be authenticated via a Machine Secret Key.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/62"];
        };
      };
      responses: {
        /**
         * 201 Created
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/63"];
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 409 Conflict
         */
        409: __Type6;
      };
    };
    /**
     * Get M2M Tokens
     * Fetches M2M tokens for a specific machine.
     * 
     * Only tokens created with the opaque token format are returned by this endpoint. JWT-format M2M tokens are stateless and are not stored.
     * 
     * This endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.
     * 
     * - When fetching M2M tokens with a Machine Secret Key, only tokens associated with the authenticated machine can be retrieved.
     * - When fetching M2M tokens with a Clerk Secret Key, tokens for any machine in the instance can be retrieved.
     */
    get: {
      parameters: {
        path?: never;
        query: {
          "subject": string;
          "revoked"?: (boolean) | null;
          "expired"?: (boolean) | null;
          "limit"?: number;
          "offset"?: (number) | null;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * 200 OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/64"];
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 403 Forbidden
         */
        403: __Type6;
        /**
         * 404 Not Found
         */
        404: __Type6;
      };
    };
  };
  "/m2m_tokens/{m2m_token_id}/revoke": {
    parameters: __EmptyParameters;
    /**
     * Revoke a M2M Token
     * Revokes a M2M Token.
     * 
     * This endpoint only revokes stored opaque-format M2M tokens. JWT-format M2M tokens are stateless and cannot be revoked.
     * 
     * This endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.
     * 
     * - When revoking a M2M Token with a Machine Secret Key, the token must managed by the Machine associated with the Machine Secret Key.
     * - When revoking a M2M Token with a Clerk Secret Key, any token on the Instance can be revoked.
     */
    post: {
      parameters: {
        path: {
          "m2m_token_id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      requestBody: __Type9;
      responses: {
        /**
         * 200 OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/67"];
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 404 Not Found
         */
        404: __Type6;
      };
    };
  };
  "/m2m_tokens/verify": {
    parameters: __EmptyParameters;
    /**
     * Verify a M2M Token
     * Verifies a M2M Token.
     * 
     * This endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.
     * 
     * - When verifying a M2M Token with a Machine Secret Key, the token must be granted access to the Machine associated with the Machine Secret Key.
     * - When verifying a M2M Token with a Clerk Secret Key, any token on the Instance can be verified.
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            "token": string;
          };
        };
      };
      responses: {
        /**
         * 200 OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/68"];
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 404 Not Found
         */
        404: __Type6;
      };
    };
  };
  "/oauth_applications/access_tokens/verify": {
    parameters: __EmptyParameters;
    /**
     * Verify an OAuth Access Token
     */
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            /**
             * The access token to verify.
             */
            "access_token"?: string;
            /**
             * The access token to verify. This is deprecated, use `access_token` instead.
             * @deprecated
             */
            "secret"?: string;
          };
        };
      };
      responses: {
        /**
         * 200 OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": ({
              "object": "clerk_idp_oauth_access_token";
              "id": string;
              "client_id": string;
              "subject": string;
              "scopes": Array<string>;
              /**
               * The audiences of the access token. Omitted when no audience is set.
               */
              "aud"?: Array<string>;
              /**
               * The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.
               */
              "act"?: {
                "iss"?: string;
                "sub": string;
                "act"?: {
                  "iss"?: string;
                  "sub": string;
                };
              };
              "revoked": boolean;
              "revocation_reason": (string) | null;
              "expired": boolean;
              "expiration": (number) | null;
              "created_at": number;
              "updated_at": number;
            } | {
              /**
               * Indicates that a JWT access token is not active (expired)
               */
              "active": false;
            });
          };
        };
        /**
         * 400 Bad Request
         */
        400: __Type6;
        /**
         * 404 Not Found
         */
        404: __Type6;
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": (__externalSchemas["#/x-openapi-content-mapper-projections/1"]);
  "#/x-openapi-content-mapper-projections/4": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
  "#/x-openapi-content-mapper-projections/5": Array<__externalSchemas["#/x-openapi-content-mapper-projections/6"]>;
  "#/x-openapi-content-mapper-projections/7": {
    "data": __externalSchemas["#/x-openapi-content-mapper-projections/8"];
    /**
     * Total number of machines
     */
    "total_count": number;
  };
  "#/x-openapi-content-mapper-projections/16": (__externalSchemas["#/x-openapi-content-mapper-projections/17"]) & ({
    /**
     * The secret key for the machine, only returned upon creation.
     */
    readonly "secret_key": string;
  });
  "#/x-openapi-content-mapper-projections/18": __externalSchemas["#/x-openapi-content-mapper-projections/10"];
  "#/x-openapi-content-mapper-projections/19": {
    /**
     * The ID representing the user
     */
    "user_id": string;
    /**
     * The new email address. Must adhere to the RFC 5322 specification for email address format.
     */
    "email_address": string;
    /**
     * When created, the email address will be marked as verified.
     */
    "verified"?: (boolean) | null;
    /**
     * Create this email address as the primary email address for the user.
     * Default: false, unless it is the first email address.
     */
    "primary"?: (boolean) | null;
    /**
     * If set to `true` and the email address is created as the user's new primary,
     * the previous primary email address is notified of the change.
     * By default, no notification is sent.
     */
    "notify_primary_email_address_changed"?: (boolean) | null;
  };
  "#/x-openapi-content-mapper-projections/20": {
    /**
     * The email address will be marked as verified.
     */
    "verified"?: (boolean) | null;
    /**
     * Set this email address as the primary email address for the user.
     */
    "primary"?: (boolean) | null;
    /**
     * If set to `true` and this update makes the email address the user's new primary,
     * the previous primary email address is notified of the change.
     * By default, no notification is sent.
     */
    "notify_primary_email_address_changed"?: (boolean) | null;
  };
  "#/x-openapi-content-mapper-projections/21": {
    /**
     * The ID of the verification to check, such as one returned by prepare_verification
     */
    "verification_id": string;
    /**
     * The verification code that was sent to the email address
     */
    "code": string;
    /**
     * When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.
     * Has no effect on instances with user lockout disabled.
     * To enforce lockout across a password check and a sign-in token, set this parameter on both requests.
     */
    "honor_lockout"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/22": {
    /**
     * The new email address. Must adhere to the RFC 5322 specification for email address format.
     */
    "email_address": string;
    /**
     * Controls the status of the replacement email address. Defaults to `verified`. Set to
     * `reserved` to create it reserved (unverified but usable for sign-in and locked so no
     * other user can claim it), or to `unverified` to create it neither usable for sign-in
     * nor locked.
     * 
     * **Warning:** `unverified` can lock the user out of their account. An unverified email
     * address cannot be used to sign in, so if the user has no other verified or reserved
     * identifier, they will be unable to authenticate and unable to verify this address.
     * Prefer `reserved` unless you specifically need the address left unclaimed — for
     * example so that another user can also hold it until one of them verifies it.
     */
    "identification_status"?: "verified" | "reserved" | "unverified";
    /**
     * If set to `true`, the user's previous primary email address is notified that the
     * primary email address has changed. No notification is sent when the replacement
     * is the user's current primary email address. By default, no notification is sent.
     */
    "notify_primary_email_address_changed"?: (boolean) | null;
  };
  "#/x-openapi-content-mapper-projections/23": {
    /**
     * The ID of the verification to check, such as one returned by prepare_verification
     */
    "verification_id": string;
    /**
     * The verification code that was sent to the phone number
     */
    "code": string;
    /**
     * When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.
     * Has no effect on instances with user lockout disabled.
     * To enforce lockout across a password check and a sign-in token, set this parameter on both requests.
     */
    "honor_lockout"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/24": {
    /**
     * The new phone number. Must adhere to the E.164 standard for phone number format.
     */
    "phone_number": string;
    /**
     * Controls the status of the replacement phone number. Defaults to `verified`. Set to
     * `reserved` to create it reserved (unverified but usable for sign-in and locked so no
     * other user can claim it), or to `unverified` to create it neither usable for sign-in
     * nor locked.
     * 
     * **Warning:** `unverified` can lock the user out of their account. An unverified phone
     * number cannot be used to sign in, so if the user has no other verified or reserved
     * identifier, they will be unable to authenticate and unable to verify this number.
     * Prefer `reserved` unless you specifically need the number left unclaimed — for
     * example so that another user can also hold it until one of them verifies it.
     */
    "identification_status"?: "verified" | "reserved" | "unverified";
  };
  "#/x-openapi-content-mapper-projections/25": {
    /**
     * The JWT that is sent via the `__session` cookie from your frontend.
     * Note: this JWT must be associated with the supplied session ID.
     */
    "expired_token": string;
    /**
     * The refresh token from the `__refresh` cookie set via FAPI's handshake flow.
     */
    "refresh_token": string;
    /**
     * The origin of the request.
     */
    "request_origin": string;
    /**
     * The headers of the request.
     */
    "request_headers"?: (Record<string, unknown>) | null;
    /**
     * The format of the response.
     */
    "format"?: "token" | "cookie";
    /**
     * The IP address of the request.
     */
    "request_originating_ip"?: (string) | null;
  };
  "#/x-openapi-content-mapper-projections/26": {
    /**
     * When set to `true`, also clears Device Trust for the session's user and client, including when the session is already revoked.
     * Trust belongs to the user and client rather than the session, so this applies to the whole device, including any other session the user has on that client. Other users on the same client are unaffected.
     * For a session a native application received through hosted auth, this also clears the browser client the user signed in on.
     * The next sign-in by this user on the client counts as a new device: it can require a Device Trust challenge and sends the new device email.
     * A value that is not a boolean returns a 422 and does not revoke the session.
     */
    "reset_client_trust"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/27": {
    /**
     * The ID of the user as used in your external systems or your previous authentication solution.
     * Must be unique across your instance.
     */
    "external_id"?: (string) | null;
    /**
     * The first name to assign to the user
     */
    "first_name"?: (string) | null;
    /**
     * The last name to assign to the user
     */
    "last_name"?: (string) | null;
    /**
     * The locale to assign to the user (e.g., "en-US", "fr-FR")
     */
    "locale"?: (string) | null;
    /**
     * The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.
     */
    "timezone"?: (string) | null;
    /**
     * The ID of the email address to set as primary.
     * It must be verified, and present on the current user.
     */
    "primary_email_address_id"?: (string) | null;
    /**
     * If set to `true`, the user will be notified that their primary email address has changed.
     * By default, no notification is sent.
     */
    "notify_primary_email_address_changed"?: (boolean) | null;
    /**
     * The ID of the phone number to set as primary.
     * It must be verified, and present on the current user.
     */
    "primary_phone_number_id"?: (string) | null;
    /**
     * The ID of the web3 wallets to set as primary.
     * It must be verified, and present on the current user.
     */
    "primary_web3_wallet_id"?: (string) | null;
    /**
     * The username to give to the user.
     * It must be unique across your instance.
     */
    "username"?: (string) | null;
    /**
     * The ID of the image to set as the user's profile image
     */
    "profile_image_id"?: (string) | null;
    /**
     * The plaintext password to give the user.
     * Must be at least 8 characters long, and cannot be in any list of hacked passwords.
     */
    "password"?: (string) | null;
    /**
     * In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.
     * The digests should be generated with one of the supported algorithms.
     * The hashing algorithm can be specified using the `password_hasher` property.
     */
    "password_digest"?: string;
    "password_hasher"?: components["schemas"]["PasswordHasher"];
    /**
     * Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.
     */
    "skip_password_checks"?: (boolean) | null;
    /**
     * Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.
     */
    "sign_out_of_other_sessions"?: (boolean) | null;
    /**
     * In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.
     */
    "totp_secret"?: (string) | null;
    /**
     * If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.
     */
    "backup_codes"?: Array<string>;
    /**
     * If true, the user can delete themselves with the Frontend API.
     */
    "delete_self_enabled"?: (boolean) | null;
    /**
     * If true, the user can create organizations with the Frontend API.
     */
    "create_organization_enabled"?: (boolean) | null;
    /**
     * A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format.
     */
    "legal_accepted_at"?: (string) | null;
    /**
     * When set to `true` all legal checks are skipped.
     */
    "skip_legal_checks"?: (boolean) | null;
    /**
     * The maximum number of organizations the user can create. 0 means unlimited.
     */
    "create_organizations_limit"?: (number) | null;
    /**
     * A custom date/time denoting _when_ the user signed up to the application.
     */
    "created_at"?: (string) | null;
    /**
     * When set to `true`, the user will bypass Device Trust checks during sign-in.
     */
    "bypass_client_trust"?: (boolean) | null;
  };
  "#/x-openapi-content-mapper-projections/28": {
    /**
     * The ID of the user to merge into the user in the path. This user is deleted.
     */
    "from_user_id": string;
    /**
     * Return the merged user without changing anything.
     */
    "dry_run"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/29": {
    "user": __externalSchemas["#/x-openapi-content-mapper-projections/30"];
    "deleted_user": __externalSchemas["#/x-openapi-content-mapper-projections/31"];
  };
  "#/x-openapi-content-mapper-projections/32": {
    "file"?: __externalSchemas["#/x-openapi-content-mapper-projections/33"];
  };
  "#/x-openapi-content-mapper-projections/34": {
    /**
     * Set to `true` to revoke all of the user's active sessions after removing the password.
     */
    "sign_out_of_other_sessions"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/35": {
    /**
     * The user password to verify
     */
    "password": string;
    /**
     * When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.
     * Has no effect on instances with user lockout disabled.
     * To enforce lockout across a password check and a sign-in token, set this parameter on both requests.
     */
    "honor_lockout"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/36": {
    /**
     * The TOTP or backup code to verify
     */
    "code": string;
    /**
     * When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.
     * Has no effect on instances with user lockout disabled.
     * To enforce lockout across a password check and a sign-in token, set this parameter on both requests.
     */
    "honor_lockout"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/37": {
    /**
     * The email address the invitation will be sent to
     */
    "email_address": string;
    /**
     * Metadata that will be attached to the newly created invitation.
     * The value of this property should be a well-formed JSON object.
     * Once the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.
     */
    "public_metadata"?: Record<string, unknown>;
    /**
     * Optional URL which specifies where to redirect the user once they click the invitation link.
     * This is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.
     */
    "redirect_url"?: string;
    /**
     * Optional flag which denotes whether an email invitation should be sent to the given email address.
     * Defaults to `true`.
     */
    "notify"?: (boolean) | null;
    /**
     * Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.
     */
    "ignore_existing"?: (boolean) | null;
    /**
     * The number of days the invitation will be valid for. By default, the invitation expires after 30 days.
     */
    "expires_in_days"?: (number) | null;
    /**
     * The slug of the email template to use for the invitation email.
     */
    "template_slug"?: "invitation" | "waitlist_invitation";
  };
  "#/x-openapi-content-mapper-projections/38": (
    [__externalSchemas["#/x-openapi-content-mapper-projections/39"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"], __externalSchemas["#/x-openapi-content-mapper-projections/39"]]
  );
  "#/x-openapi-content-mapper-projections/40": {
    /**
     * The identifier to be added in the allow-list.
     * This can be an email address, a phone number, or a web3 wallet.
     */
    "identifier": string;
    /**
     * This flag denotes whether the given identifier will receive an invitation to join the application.
     * Note that this only works for email address and phone number identifiers.
     */
    "notify"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/41": {
    /**
     * Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.
     */
    "restricted_to_allowlist"?: (boolean) | null;
    /**
     * The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.
     * Only alphanumeric values are allowed.
     * Note that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).
     */
    "from_email_address"?: (string) | null;
    /**
     * Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.
     */
    "progressive_sign_up"?: (boolean) | null;
    /**
     * Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.
     * Defaults to true for development instances.
     */
    "test_mode"?: (boolean) | null;
  };
  "#/x-openapi-content-mapper-projections/42": {
    /**
     * The ID of the user being impersonated.
     */
    "user_id": string;
    /**
     * The actor payload. It needs to include a sub property which should contain the ID of the actor.
     * This whole payload will be also included in the JWT session token.
     */
    "actor": ({
      /**
       * The ID of the actor.
       */
      "sub": string;
      /**
       * Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.
       */
      "type"?: string;
    } & Record<string, unknown>);
    /**
     * Optional parameter to specify the life duration of the actor token in seconds.
     * By default, the duration is 1 hour.
     */
    "expires_in_seconds"?: number;
    /**
     * The maximum duration that the session which will be created by the generated actor token should last.
     * By default, the duration of a session created via an actor token, lasts 30 minutes.
     */
    "session_max_duration_in_seconds"?: number;
  };
  "#/x-openapi-content-mapper-projections/43": {
    /**
     * The name of the machine
     */
    "name": string;
    /**
     * Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.
     */
    "scoped_machines"?: Array<string>;
    /**
     * The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.
     */
    "default_token_ttl"?: number;
  };
  "#/x-openapi-content-mapper-projections/44": {
    /**
     * The ID of the user that will be credited with the image upload.
     */
    "uploader_user_id"?: string;
    "file": __externalSchemas["#/x-openapi-content-mapper-projections/45"];
  };
  "#/x-openapi-content-mapper-projections/46": __Type2;
  "#/x-openapi-content-mapper-projections/47": (
    [__externalSchemas["#/x-openapi-content-mapper-projections/48"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"]]
    | [__externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"], __externalSchemas["#/x-openapi-content-mapper-projections/48"]]
  );
  "#/x-openapi-content-mapper-projections/49": {
    /**
     * The ID of the user that can use the newly created sign in token
     */
    "user_id": string;
    /**
     * The ID of the organization to activate when the user signs in.
     * Organizations must be enabled for the instance, and the user must be a member of the organization.
     */
    "org_id"?: (string) | null;
    /**
     * Optional parameter to specify the life duration of the sign in token in seconds.
     * By default, the duration is 30 days, or 10 minutes when `second_factor_verification` is set.
     */
    "expires_in_seconds"?: (number) | null;
    /**
     * Optional parameter that lets a user with a second factor enabled complete the sign in without being prompted for it.
     * When omitted, redeeming the token completes only the first factor, and the user must still complete their second factor.
     * `fresh`: the second factor is treated as verified at sign in. The session token's `fva` claim reports a second factor age of 0.
     * `stale`: the second factor is treated as unverified. The session token's `fva` claim reports the maximum second factor age of 99999, so any reverification that requires a second factor prompts the user to complete one.
     * Has no effect for users without a second factor enabled.
     * A token created with this parameter signs in a user with a second factor enabled without prompting for it, so `expires_in_seconds` defaults to 10 minutes. We recommend keeping it short.
     */
    "second_factor_verification"?: "fresh" | "stale";
    /**
     * When `true`, creating the token is rejected with a `user_locked` error if the user is locked, and so is redeeming it. A token rejected on redemption stays pending and can be redeemed once the user is unlocked.
     * Has no effect on instances with user lockout disabled.
     * To enforce lockout across a password check and a sign-in token, set this parameter on both requests.
     */
    "honor_lockout"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/50": {
    /**
     * The name of the new OAuth application.
     * Max length: 256
     */
    "name": string;
    /**
     * An array of redirect URIs of the new OAuth application
     */
    "redirect_uris"?: (Array<string>) | null;
    /**
     * The callback URL of the new OAuth application
     * @deprecated
     */
    "callback_url"?: (string) | null;
    /**
     * Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.
     */
    "scopes"?: (string) | null;
    /**
     * True to enable a consent screen to display in the authentication flow.
     */
    "consent_screen_enabled"?: (boolean) | null;
    /**
     * True to require the Proof Key of Code Exchange (PKCE) flow.
     */
    "pkce_required"?: (boolean) | null;
    /**
     * An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.
     */
    "audience_uri"?: (string) | null;
    /**
     * Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.
     */
    "token_exchange_enabled"?: boolean;
    /**
     * Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.
     */
    "adopt_audience_resource"?: boolean;
    /**
     * True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.
     */
    "device_authorization_grant_enabled"?: (boolean) | null;
    /**
     * If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.
     */
    "public"?: (boolean) | null;
  };
  "#/x-openapi-content-mapper-projections/51": {
    /**
     * The ID of the user that will be credited with the image upload.
     */
    "uploader_user_id"?: string;
    "file": __externalSchemas["#/x-openapi-content-mapper-projections/52"];
  };
  "#/x-openapi-content-mapper-projections/53": {
    /**
     * Identifies the user on whose behalf the agent task is created.
     * Exactly one of user_id or identifier must be provided.
     */
    "on_behalf_of": {
      /**
       * The ID of the user.
       */
      "user_id"?: string;
      /**
       * A verified identifier (e.g. email address) belonging to the user.
       */
      "identifier"?: string;
    };
    /**
     * The permissions granted to the agent task. Must be "*" (all permissions).
     */
    "permissions": "*";
    /**
     * A name identifying the agent. Used to derive a stable agent_id per instance.
     * Logged for audit purposes.
     */
    "agent_name": string;
    /**
     * A description of the task being performed. Logged for audit purposes.
     */
    "task_description": string;
    /**
     * The URL the user is redirected to after the agent task is accepted.
     * Must be a valid absolute URL with an `https` scheme in production instances.
     * In development instances, `http` is also permitted.
     * The URL's domain must belong to one of the instance's associated domains
     * (primary or satellite); otherwise the redirect will be rejected when the
     * task ticket is consumed.
     */
    "redirect_url": string;
    /**
     * The maximum duration that the session which will be created by the generated agent task should last.
     * By default, the duration of a session created via an agent task lasts 30 minutes.
     */
    "session_max_duration_in_seconds"?: number;
    /**
     * When true, the session created by the agent task can refresh only its own session token and read.
     * Clerk's Frontend API refuses every other write from a browser client that holds the session,
     * including touch, sign-out through the API (the browser's cookie sign-out GET stays allowed), profile and organization writes, sign-in and sign-up, and OAuth approval.
     * It also refuses changing the session's workspace (its active organization).
     * Expect an app that relies on those calls, such as the clerk-js touch and sign-out, to receive 403 errors.
     * The session token's `agt` claim then carries `rst: true`; it omits `rst` for an unrestricted session.
     */
    "session_restricted"?: boolean;
    /**
     * The organization the agent task session starts in. The user must be a member of it.
     * If omitted, the user's last active organization is used, or the personal workspace
     * when the user has none. When session_restricted is true, the session cannot use another
     * workspace and ends when this one is no longer available, and creation fails when
     * the result is the personal workspace but the user must choose an organization.
     */
    "session_organization_id"?: string;
  };
  "#/x-openapi-content-mapper-projections/54": __Type1;
  "#/x-openapi-content-mapper-projections/55": [__externalSchemas["#/x-openapi-content-mapper-projections/56"], ...Array<__externalSchemas["#/x-openapi-content-mapper-projections/56"]>];
  "#/x-openapi-content-mapper-projections/57": {
    /**
     * Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.
     */
    "ignore_existing"?: (boolean) | null;
  };
  "#/x-openapi-content-mapper-projections/58": __externalSchemas["#/x-openapi-content-mapper-projections/59"];
  "#/x-openapi-content-mapper-projections/60": {
    "organization_id"?: string;
    "it_contact_id"?: string;
    "scopes"?: Array<string>;
    "seconds_until_expiration"?: number;
  };
  "#/x-openapi-content-mapper-projections/61": {
    "type"?: string;
    "name": string;
    "description"?: (string) | null;
    "subject": string;
    "claims"?: unknown;
    "scopes"?: Array<string>;
    "created_by"?: (string) | null;
    "seconds_until_expiration"?: (number) | null;
  };
  "#/x-openapi-content-mapper-projections/62": {
    "token_format"?: "opaque" | "jwt";
    "seconds_until_expiration"?: (number) | null;
    "claims"?: unknown;
    /**
     * Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.
     * 
     * Use this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.
     * 
     * Must be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.
     * 
     * Only applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.
     */
    "min_remaining_ttl_seconds"?: number;
  };
  "#/x-openapi-content-mapper-projections/63": {
    "object": "machine_to_machine_token";
    "id": string;
    "subject": string;
    "claims"?: unknown;
    "scopes"?: Array<string>;
    "token": string;
    "revoked": boolean;
    "revocation_reason": (string) | null;
    "expired": boolean;
    /**
     * The timestamp for when the token will expire, in milliseconds
     */
    "expiration": (number) | null;
    /**
     * The timestamp for when the token was last used, in milliseconds
     */
    "last_used_at": (number) | null;
    /**
     * The timestamp for when the token was created, in milliseconds
     */
    "created_at": number;
    /**
     * The timestamp for when the token was last updated, in milliseconds
     */
    "updated_at": number;
  };
  "#/x-openapi-content-mapper-projections/64": {
    "m2m_tokens": __externalSchemas["#/x-openapi-content-mapper-projections/65"];
    "total_count": number;
  };
  "#/x-openapi-content-mapper-projections/67": __Type0;
  "#/x-openapi-content-mapper-projections/68": __Type0;
  "#/x-openapi-content-mapper-projections/1": Array<__externalSchemas["#/x-openapi-content-mapper-projections/2"]>;
  "#/x-openapi-content-mapper-projections/3": {
    "id": string;
    /**
     * String representing the object's type. Objects of the same type share the same value.
     * 
     */
    "object": "user";
    "external_id": (string) | null;
    "primary_email_address_id": (string) | null;
    "primary_phone_number_id": (string) | null;
    "primary_web3_wallet_id": (string) | null;
    "username": (string) | null;
    "first_name": (string) | null;
    "last_name": (string) | null;
    "locale"?: (string) | null;
    "timezone"?: (string) | null;
    /**
     * @deprecated
     */
    "profile_image_url"?: string;
    "image_url"?: string;
    "has_image": boolean;
    "public_metadata": Record<string, unknown>;
    "private_metadata"?: (Record<string, unknown>) | null;
    "unsafe_metadata"?: Record<string, unknown>;
    "email_addresses": Array<components["schemas"]["EmailAddress"]>;
    "phone_numbers": Array<components["schemas"]["PhoneNumber"]>;
    "web3_wallets": Array<components["schemas"]["Web3Wallet"]>;
    "passkeys": Array<components["schemas"]["Passkey"]>;
    "password_enabled": boolean;
    "two_factor_enabled": boolean;
    "totp_enabled": boolean;
    "backup_code_enabled": boolean;
    /**
     * Unix timestamp of when MFA was last enabled for this user. It should be noted that this field is not nullified if MFA is disabled.
     * 
     */
    "mfa_enabled_at": (number) | null;
    /**
     * Unix timestamp of when MFA was last disabled for this user. It should be noted that this field is not nullified if MFA is enabled again.
     * 
     */
    "mfa_disabled_at": (number) | null;
    /**
     * Unix timestamp of when the user's password was last updated.
     * 
     */
    "password_last_updated_at"?: (number) | null;
    "external_accounts": Array<components["schemas"]["ExternalAccountWithVerification"]>;
    "saml_accounts": Array<components["schemas"]["SAMLAccount"]>;
    "enterprise_accounts": Array<components["schemas"]["EnterpriseAccount"]>;
    "organization_memberships"?: Array<components["schemas"]["OrganizationMembership"]>;
    /**
     * Unix timestamp of last sign-in.
     * 
     */
    "last_sign_in_at": (number) | null;
    /**
     * Flag to denote whether user is banned or not.
     * 
     */
    "banned": boolean;
    /**
     * Flag to denote whether user is currently locked, i.e. restricted from signing in or not.
     * 
     */
    "locked": boolean;
    /**
     * Flag to denote whether user has been deprovisioned and is restricted from signing in.
     * 
     */
    "deprovisioned"?: boolean;
    /**
     * The number of seconds remaining until the lockout period expires for a locked user. A null value for a locked user indicates that lockout never expires.
     * 
     */
    "lockout_expires_in_seconds": (number) | null;
    /**
     * The number of verification attempts remaining until the user is locked. Null if account lockout is not enabled. Note: if a user is locked explicitly via the Backend API, they may still have verification attempts remaining.
     * 
     */
    "verification_attempts_remaining": (number) | null;
    /**
     * Unix timestamp of last update.
     * 
     */
    "updated_at": number;
    /**
     * Unix timestamp of creation.
     * 
     */
    "created_at": number;
    /**
     * If enabled, user can delete themselves via FAPI.
     * 
     */
    "delete_self_enabled": boolean;
    /**
     * If enabled, user can create organizations via FAPI.
     * 
     */
    "create_organization_enabled": boolean;
    /**
     * The maximum number of organizations the user can create. 0 means unlimited.
     * 
     */
    "create_organizations_limit"?: (number) | null;
    /**
     * Unix timestamp of the latest session activity, with day precision.
     * 
     */
    "last_active_at": (number) | null;
    /**
     * Unix timestamp of when the user accepted the legal requirements.
     * 
     */
    "legal_accepted_at": (number) | null;
    /**
     * When set to `true`, the user will bypass Device Trust checks during sign-in.
     */
    "bypass_client_trust"?: boolean;
    /**
     * All loaded directory links. Omitted when links were not loaded; an empty array means the user has no directory links.
     * 
     */
    "directories"?: Array<components["schemas"]["SCIMUserMetadata"]>;
    /**
     * The most recently updated directory link. Use directories for all links.
     * @deprecated
     */
    "directory"?: (components["schemas"]["SCIMUserMetadata"]);
    /**
     * Alias of directory. Use directories for all links.
     * @deprecated
     */
    "scim"?: (components["schemas"]["SCIMUserMetadata"]);
  };
  "#/x-openapi-content-mapper-projections/6": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
  "#/x-openapi-content-mapper-projections/8": Array<__externalSchemas["#/x-openapi-content-mapper-projections/9"]>;
  "#/x-openapi-content-mapper-projections/17": __externalSchemas["#/x-openapi-content-mapper-projections/10"];
  "#/x-openapi-content-mapper-projections/10": (__externalSchemas["#/x-openapi-content-mapper-projections/11"]) & (__externalSchemas["#/x-openapi-content-mapper-projections/12"]);
  "#/x-openapi-content-mapper-projections/30": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
  "#/x-openapi-content-mapper-projections/31": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
  "#/x-openapi-content-mapper-projections/33": Blob;
  "#/x-openapi-content-mapper-projections/39": {
    /**
     * The email address the invitation will be sent to
     */
    "email_address": string;
    /**
     * Metadata that will be attached to the newly created invitation.
     * The value of this property should be a well-formed JSON object.
     * Once the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.
     */
    "public_metadata"?: (Record<string, unknown>) | null;
    /**
     * The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).
     */
    "redirect_url"?: (string) | null;
    /**
     * Optional flag which denotes whether an email invitation should be sent to the given email address.
     * Defaults to true.
     */
    "notify"?: (boolean) | null;
    /**
     * Whether an invitation should be created if there is already an existing invitation for this email
     * address, or it's claimed by another user.
     */
    "ignore_existing"?: (boolean) | null;
    /**
     * The number of days the invitation will be valid for. By default, the invitation expires after 30 days.
     */
    "expires_in_days"?: (number) | null;
    /**
     * The slug of the email template to use for the invitation email.
     */
    "template_slug"?: "invitation" | "waitlist_invitation";
  };
  "#/x-openapi-content-mapper-projections/45": Blob;
  "#/x-openapi-content-mapper-projections/48": __Type2;
  "#/x-openapi-content-mapper-projections/52": Blob;
  "#/x-openapi-content-mapper-projections/56": __Type1;
  "#/x-openapi-content-mapper-projections/59": {
    /**
     * The ID of the plan this price belongs to.
     */
    "plan_id": string;
    /**
     * The currency code (e.g., "USD"). Defaults to USD.
     */
    "currency"?: string;
    /**
     * The monthly amount in cents. Use `0` for a complimentary price. Positive amounts must be at least $1 (100 cents).
     */
    "amount": (number) | null;
    /**
     * The monthly amount in cents when billed annually. Use `0` for a complimentary price. Positive amounts must be at least $1 (100 cents).
     */
    "annual_monthly_amount"?: (number) | null;
    /**
     * An optional description for this custom price.
     */
    "description"?: string;
    /**
     * Which billing periods this price supports. Inferred from amounts if omitted.
     */
    "supported_billing_periods"?: "month" | "annual" | "both";
  };
  "#/x-openapi-content-mapper-projections/65": Array<__externalSchemas["#/x-openapi-content-mapper-projections/66"]>;
  "#/x-openapi-content-mapper-projections/2": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
  "#/x-openapi-content-mapper-projections/9": __externalSchemas["#/x-openapi-content-mapper-projections/10"];
  "#/x-openapi-content-mapper-projections/11": __externalSchemas["#/x-openapi-content-mapper-projections/13"];
  "#/x-openapi-content-mapper-projections/12": {
    "scoped_machines": __externalSchemas["#/x-openapi-content-mapper-projections/14"];
  };
  "#/x-openapi-content-mapper-projections/66": __Type0;
  "#/x-openapi-content-mapper-projections/13": {
    "object": "machine";
    /**
     * Unique identifier for the machine.
     */
    "id": string;
    /**
     * The name of the machine.
     */
    "name": string;
    /**
     * The ID of the instance this machine belongs to.
     */
    "instance_id": string;
    /**
     * Unix timestamp of creation.
     */
    "created_at": number;
    /**
     * Unix timestamp of last update.
     */
    "updated_at": number;
    /**
     * The default time-to-live (TTL) in seconds for tokens created by this machine.
     */
    "default_token_ttl"?: number;
  };
  "#/x-openapi-content-mapper-projections/14": Array<__externalSchemas["#/x-openapi-content-mapper-projections/15"]>;
  "#/x-openapi-content-mapper-projections/15": __externalSchemas["#/x-openapi-content-mapper-projections/13"];
}
type __Type0 = {
  "object": "machine_to_machine_token";
  "id": string;
  "subject": string;
  "claims"?: unknown;
  "scopes"?: Array<string>;
  "revoked": boolean;
  "revocation_reason": (string) | null;
  "expired": boolean;
  /**
   * The timestamp for when the token will expire, in milliseconds
   */
  "expiration": (number) | null;
  /**
   * The timestamp for when the token was last used, in milliseconds
   */
  "last_used_at": (number) | null;
  /**
   * The timestamp for when the token was created, in milliseconds
   */
  "created_at": number;
  /**
   * The timestamp for when the token was last updated, in milliseconds
   */
  "updated_at": number;
};
type __Type1 = {
  /**
   * The email address to add to the waitlist
   */
  "email_address": string;
  /**
   * Optional flag which denotes whether a confirmation email should be sent to the given email address.
   * Defaults to `true`.
   */
  "notify"?: (boolean) | null;
};
type __Type2 = {
  /**
   * The email address of the new member that is going to be invited to the organization
   */
  "email_address": string;
  /**
   * The ID of the user that invites the new member to the organization.
   * Must be an administrator in the organization.
   */
  "inviter_user_id"?: (string) | null;
  /**
   * The role of the new member in the organization
   */
  "role": string;
  /**
   * Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.
   * When the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.
   */
  "public_metadata"?: (Record<string, unknown>) | null;
  /**
   * Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.
   * When the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.
   */
  "private_metadata"?: (Record<string, unknown>) | null;
  /**
   * Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.
   */
  "redirect_url"?: (string) | null;
  /**
   * The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.
   */
  "expires_in_days"?: (number) | null;
  /**
   * Optional flag which denotes whether an email invitation should be sent to the given email address.
   * Defaults to `true`.
   */
  "notify"?: (boolean) | null;
};
type __Type3 = {
  "message": string;
  "long_message": string;
  "code": string;
};
type __Type4 = {
  "errors": Array<__Type3>;
};
type __Type5 = {
  "application/json": __Type4;
};
type __Type6 = {
  headers: __ResponseHeaders;
  content: __Type5;
};
type __Type7 = {
  "revocation_reason"?: (string) | null;
};
type __Type8 = {
  "application/json": __Type7;
};
type __Type9 = {
  content: __Type8;
};
type __Type10 = {
  "object": "api_key";
  "id": string;
  "type": string;
  "subject": string;
  "name": string;
  "description"?: (string) | null;
  "claims": unknown;
  "scopes": Array<string>;
  "revoked": boolean;
  "revocation_reason": (string) | null;
  "expired": boolean;
  /**
   * The timestamp for when the API key will expire, in milliseconds
   */
  "expiration": (number) | null;
  "created_by": (string) | null;
  /**
   * The timestamp for when the API key was last used, in milliseconds
   */
  "last_used_at": (number) | null;
  /**
   * The timestamp for when the API key was created, in milliseconds
   */
  "created_at": number;
  /**
   * The timestamp for when the API key was last updated, in milliseconds
   */
  "updated_at": number;
};
type __Type11 = {
  "application/json": __Type10;
};
type __Type12 = {
  headers: __ResponseHeaders;
  content: __Type11;
};
type __Type13 = {
  /**
   * 200 OK
   */
  200: __Type12;
  /**
   * 400 Bad Request
   */
  400: __Type6;
  /**
   * 404 Not Found
   */
  404: __Type6;
};
type __Type14 = {
  "application/json": {
    "secret": string;
  };
};
type __Type15 = {
  path: {
    "apiKeyID": string;
  };
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type16 = {
  /**
   * The ID of the directory.
   */
  "directory_id": string;
};
type __Type17 = {
  path: __Type16;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type18 = {
  /**
   * The ID of the directory.
   */
  "directory_id": string;
  /**
   * The ID of the group, as assigned by the directory.
   */
  "group_id": string;
};
type __Type19 = {
  200: components["responses"]["DeletedObject"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
};
type __Type20 = {
  /**
   * Applies a limit to the number of results returned.
   * Can be used for paginating the results together with `offset`.
   */
  "limit"?: number;
  /**
   * Skip the first `offset` results when paginating.
   * Needs to be an integer greater or equal to zero.
   * To be used in conjunction with `limit`.
   */
  "offset"?: number;
};
type __Type21 = {
  path?: never;
  query?: __Type20;
  header?: never;
  cookie?: never;
};
type __Type22 = {
  /**
   * The ID of the directory.
   */
  "scim_directory_id": string;
};
type __Type23 = {
  path: __Type22;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type24 = {
  "application/json": components["schemas"]["ClerkErrors"];
};
type __Type25 = {
  headers: __ResponseHeaders;
  content: __Type24;
};
type __Type26 = {
  200: components["responses"]["RoleSet"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  422: components["responses"]["UnprocessableEntity"];
};
type __Type27 = {
  /**
   * The key or ID of the role set
   */
  "role_set_key_or_id": string;
};
type __Type28 = {
  path: __Type27;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type29 = {
  /**
   * Whether to paginate the results.
   * If true, the results will be paginated.
   * If false, the results will not be paginated.
   */
  "paginated"?: boolean;
  /**
   * Applies a limit to the number of results returned.
   * Can be used for paginating the results together with `offset`.
   */
  "limit"?: number;
  /**
   * Skip the first `offset` results when paginating.
   * Needs to be an integer greater or equal to zero.
   * To be used in conjunction with `limit`.
   */
  "offset"?: number;
};
type __Type30 = {
  path?: never;
  query?: __Type29;
  header?: never;
  cookie?: never;
};
type __Type31 = {
  200: components["responses"]["CommerceDiscountRedemption"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  409: components["responses"]["Conflict"];
  422: components["responses"]["UnprocessableEntity"];
  500: components["responses"]["ClerkErrors"];
};
type __Type32 = {
  200: components["responses"]["WaitlistEntry"];
  400: components["responses"]["ClerkErrors"];
  404: components["responses"]["ResourceNotFound"];
  409: components["responses"]["Conflict"];
  422: components["responses"]["UnprocessableEntity"];
};
type __Type33 = {
  200: components["responses"]["DeletedObject"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
};
type __Type34 = {
  /**
   * The ID of the enterprise connection
   */
  "enterprise_connection_id": string;
};
type __Type35 = {
  path: __Type34;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type36 = {
  200: components["responses"]["DeletedObject"];
  402: components["responses"]["PaymentRequired"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
};
type __Type37 = {
  /**
   * Display name for the custom attribute
   */
  "name": string;
  /**
   * Key used to store the attribute in the user's metadata
   */
  "key": string;
  /**
   * Path to extract the attribute value from SSO claims
   */
  "sso_path"?: string;
  /**
   * GJSON path to extract the attribute value from SCIM user resources
   */
  "scim_path"?: string;
  /**
   * The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.
   */
  "directory_path"?: string;
  /**
   * When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.
   */
  "multi_valued"?: boolean;
};
type __Type38 = {
  200: components["responses"]["SAMLConnection"];
  402: components["responses"]["PaymentRequired"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  409: components["responses"]["ClerkErrors"];
  422: components["responses"]["UnprocessableEntity"];
};
type __Type39 = {
  headers: __ResponseHeaders;
  content?: never;
};
type __Type40 = {
  200: components["responses"]["SignUp"];
  403: components["responses"]["AuthorizationInvalid"];
};
type __Type41 = {
  200: components["responses"]["DeletedObject"];
  404: components["responses"]["ResourceNotFound"];
};
type __Type42 = {
  /**
   * The ID of the redirect URL
   */
  "id": string;
};
type __Type43 = {
  path: __Type42;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type44 = {
  /**
   * The ID of the organization to which the domain belongs
   */
  "organization_id": string;
  /**
   * The ID of the domain
   */
  "domain_id": string;
};
type __Type45 = {
  path: __Type44;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type46 = {
  /**
   * The organization ID.
   */
  "organization_id": string;
};
type __Type47 = {
  /**
   * The ID of the organization to which this membership belongs
   */
  "organization_id": string;
  /**
   * The ID of the user to which this membership belongs
   */
  "user_id": string;
};
type __Type48 = {
  path: __Type47;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type49 = {
  200: components["responses"]["OrganizationInvitation"];
  400: components["responses"]["ClerkErrors"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
};
type __Type50 = {
  /**
   * The organization ID.
   */
  "organization_id": string;
  /**
   * The organization invitation ID.
   */
  "invitation_id": string;
};
type __Type51 = {
  path: __Type50;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type52 = {
  200: components["responses"]["CommerceCreditLedger"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  409: components["responses"]["ClerkErrors"];
  422: components["responses"]["UnprocessableEntity"];
  500: components["responses"]["ClerkErrors"];
};
type __Type53 = {
  "application/json": components["schemas"]["AdjustCreditBalanceRequest"];
};
type __Type54 = {
  content: __Type53;
};
type __Type55 = {
  200: components["responses"]["CommerceCreditBalance"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  422: components["responses"]["UnprocessableEntity"];
  500: components["responses"]["ClerkErrors"];
};
type __Type56 = {
  200: components["responses"]["CommerceSubscription"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  422: components["responses"]["UnprocessableEntity"];
  500: components["responses"]["ClerkErrors"];
};
type __Type57 = {
  200: components["responses"]["Organization"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  422: components["responses"]["UnprocessableEntity"];
};
type __Type58 = {
  200: components["responses"]["Machine"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  422: components["responses"]["UnprocessableEntity"];
};
type __Type59 = {
  /**
   * JWT Template ID
   */
  "template_id": string;
};
type __Type60 = {
  path: __Type59;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type61 = {
  200: components["responses"]["JWTTemplate"];
  400: components["responses"]["ClerkErrors"];
  402: components["responses"]["PaymentRequired"];
  422: components["responses"]["UnprocessableEntity"];
};
type __Type62 = {
  /**
   * JWT template name
   */
  "name": string;
  /**
   * JWT template claims in JSON format
   */
  "claims": Record<string, unknown>;
  /**
   * JWT lifetime
   */
  "lifetime"?: (number) | null;
  /**
   * JWT allowed clock skew
   */
  "allowed_clock_skew"?: (number) | null;
  /**
   * Whether a custom signing key/algorithm is also provided for this template
   */
  "custom_signing_key"?: boolean;
  /**
   * The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.
   */
  "signing_algorithm"?: (string) | null;
  /**
   * The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.
   */
  "signing_key"?: (string) | null;
};
type __Type63 = {
  "application/json": __Type62;
};
type __Type64 = {
  content: __Type63;
};
type __Type65 = {
  200: components["responses"]["SvixURL"];
  400: components["responses"]["ClerkErrors"];
};
type __Type66 = {
  parameters: __EmptyParameters;
  responses: __Type65;
};
type __Type67 = {
  /**
   * Accepted
   */
  202: __Type39;
  400: components["responses"]["ClerkErrors"];
  403: components["responses"]["ClerkErrors"];
  422: components["responses"]["ClerkErrors"];
};
type __Type68 = {
  200: components["responses"]["DeletedObject"];
  402: components["responses"]["PaymentRequired"];
  404: components["responses"]["ResourceNotFound"];
};
type __Type69 = {
  200: components["responses"]["User"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  422: components["responses"]["UnprocessableEntity"];
};
type __Type70 = {
  "application/json": {
    "user_id"?: string;
  };
};
type __Type71 = {
  headers: __ResponseHeaders;
  content: __Type70;
};
type __Type72 = {
  /**
   * Successful operation.
   */
  200: __Type71;
  404: components["responses"]["ResourceNotFound"];
  500: components["responses"]["ClerkErrors"];
};
type __Type73 = {
  200: components["responses"]["User"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  422: components["responses"]["UnprocessableEntity"];
};
type __Type74 = {
  200: components["responses"]["User"];
  403: components["responses"]["AuthorizationInvalid"];
};
type __Type75 = {
  200: components["responses"]["User.List"];
  400: components["responses"]["ClerkErrors"];
  402: components["responses"]["PaymentRequired"];
};
type __Type76 = {
  200: components["responses"]["User"];
  402: components["responses"]["PaymentRequired"];
};
type __Type77 = {
  "object"?: "token";
  "jwt"?: string;
};
type __Type78 = {
  "application/json": __Type77;
};
type __Type79 = {
  headers: __ResponseHeaders;
  content: __Type78;
};
type __Type80 = {
  /**
   * OK
   */
  200: __Type79;
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
};
type __Type81 = {
  /**
   * The ID of the session
   */
  "session_id": string;
};
type __Type82 = {
  path: __Type81;
  query?: never;
  header?: never;
  cookie?: never;
};
type __Type83 = {
  200: components["responses"]["PhoneNumber"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  422: components["responses"]["UnprocessableEntity"];
};
type __Type84 = {
  200: components["responses"]["_VerificationResponse"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
  429: components["responses"]["ClerkErrors"];
  500: components["responses"]["ClerkErrors"];
};
type __Type85 = {
  200: components["responses"]["PhoneNumber"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  403: components["responses"]["AuthorizationInvalid"];
  404: components["responses"]["ResourceNotFound"];
};
type __Type86 = {
  200: components["responses"]["Client"];
  400: components["responses"]["ClerkErrors"];
  401: components["responses"]["AuthenticationInvalid"];
  404: components["responses"]["ResourceNotFound"];
};
type __Type87 = {
  /**
   * Cursor to fetch the next page of results. Pass it back as `starting_after` on the next request.
   */
  "starting_after"?: (string) | null;
  /**
   * Cursor to fetch the previous page of results. Pass it back as `ending_before` on the next request.
   */
  "ending_before"?: (string) | null;
  /**
   * Whether more results can be fetched using the `starting_after` cursor.
   */
  "has_next_page": boolean;
};
type __Type88 = {
  /**
   * Controls the login_hint sent to the IdP on SSO sign-in
   */
  "mode": "email_address" | "custom_attribute" | "off";
  /**
   * The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute
   */
  "source"?: string;
};
type __Type89 = {
  /**
   * The X.509 certificate, base64 DER without PEM armor
   */
  "certificate": string;
  /**
   * Unix timestamp (milliseconds) of the X.509 NotBefore
   */
  "issued_at": (number) | null;
  /**
   * Unix timestamp (milliseconds) of the X.509 NotAfter
   */
  "expires_at": (number) | null;
};
type __Type90 = {
  /**
   * String representing the object's type. Objects of the same type share the same value.
   * 
   */
  "object": "organization_invitation";
  "id": string;
  "email_address": string;
  "role": string;
  "role_name": string;
  "organization_id"?: string;
  "inviter_id": (string) | null;
  "public_inviter_data": components["schemas"]["OrganizationInvitationPublicUserData"];
  "status"?: string;
  "public_metadata": Record<string, unknown>;
  "private_metadata"?: Record<string, unknown>;
  "url": (string) | null;
  /**
   * Unix timestamp of expiration.
   */
  "expires_at": (number) | null;
  /**
   * Unix timestamp of creation.
   */
  "created_at": number;
  /**
   * Unix timestamp of last update.
   */
  "updated_at": number;
};
type __Type91 = {
  /**
   * String representing the object's type.
   */
  "object": "trusted_device";
  "id": string;
  "platform": "ios" | "android";
  "app_identifier": string;
  "name"?: (string) | null;
  "algorithm": "ES256";
  "status": "active" | "revoked";
  /**
   * Unix timestamp of creation in milliseconds.
   */
  "created_at": number;
  /**
   * Unix timestamp of the last update in milliseconds.
   */
  "updated_at": number;
  /**
   * Unix timestamp of the last use in milliseconds.
   */
  "last_used_at"?: (number) | null;
  /**
   * Unix timestamp of revocation in milliseconds.
   */
  "revoked_at"?: (number) | null;
};
