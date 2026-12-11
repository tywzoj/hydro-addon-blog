// Server-only: Hydro's Chrome 65 browser target does not support BigInt.
export const BLOG_PERM = {
    ACCESS: 1n << 0n,
    VIEW_PUBLISHED: 1n << 1n,
    VIEW_DRAFT_OWN: 1n << 2n,
    VIEW_DRAFT_OTHERS: 1n << 3n,
    CREATE: 1n << 4n,
    EDIT_OWN: 1n << 5n,
    EDIT_OTHERS: 1n << 6n,
    PUBLISH_OWN: 1n << 7n,
    PUBLISH_OTHERS: 1n << 8n,
    UNPUBLISH_OWN: 1n << 9n,
    UNPUBLISH_OTHERS: 1n << 10n,
    PIN_OWN: 1n << 11n,
    PIN_OTHERS: 1n << 12n,
    DELETE_OWN: 1n << 13n,
    DELETE_OTHERS: 1n << 14n,
    STAR: 1n << 15n,
    MANAGE_SETTINGS: 1n << 16n,
    CREATE_COMMENT: 1n << 17n,
    DELETE_COMMENT_OWN: 1n << 18n,
    DELETE_COMMENT: 1n << 19n,
    DELETE_COMMENT_IN_OWN_POST: 1n << 20n,
    REVIEW: 1n << 21n,
    RESET_REVIEW_COUNTERS: 1n << 22n,
} as const;
export type BlogPermission = keyof typeof BLOG_PERM;
export const BlogPermissions = Object.fromEntries(Object.keys(BLOG_PERM).map((name) => [name, name])) as {
    [Name in BlogPermission]: Name;
};
export const BLOG_PERMISSION_LABELS = Object.fromEntries(
    Object.keys(BLOG_PERM).map((name) => [name, `blog_perm_${name}`]),
) as { [Name in BlogPermission]: `blog_perm_${Name}` };

export const BLOG_NONE = 0n;
export const BLOG_ALL = -1n;
export const BLOG_KNOWN = Object.values(BLOG_PERM).reduce((mask, bit) => mask | bit, BLOG_NONE);
export const BLOG_DEFAULT =
    BLOG_PERM.ACCESS |
    BLOG_PERM.VIEW_PUBLISHED |
    BLOG_PERM.VIEW_DRAFT_OWN |
    BLOG_PERM.CREATE |
    BLOG_PERM.EDIT_OWN |
    BLOG_PERM.PUBLISH_OWN |
    BLOG_PERM.UNPUBLISH_OWN |
    BLOG_PERM.PIN_OWN |
    BLOG_PERM.DELETE_OWN |
    BLOG_PERM.STAR |
    BLOG_PERM.CREATE_COMMENT |
    BLOG_PERM.DELETE_COMMENT_OWN |
    BLOG_PERM.DELETE_COMMENT_IN_OWN_POST;
