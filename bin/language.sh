#!/usr/bin/env bash
# The dev site in Arabic for the right-to-left browser test (1.4.0).
#
#   bin/language.sh ar           switch the site to Arabic with the draft translation
#   bin/language.sh off          put the site language and the files back
#   bin/language.sh off --quiet  the same, silently (the end of a normal run)
#
# "ar" compiles build/i18n/novawork-ar.po (the draft, never shipped: language
# packs come from translate.wordpress.org) into wp-content/languages/plugins:
# novawork-ar.mo and the JSON files for the app's scripts. Any NovaWork Arabic
# files already there are moved to build/language-backup first, with the site
# language, so "off" restores exactly what was there. An interrupted run is
# undone by "off" (bin/addons.sh on runs it too) and says so.
# WordPress's Arabic core language pack must be installed on the dev site once
# by hand (wp language core install ar); no test downloads anything.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
[[ -f "$ROOT/.dev.env" ]] && source "$ROOT/.dev.env"
: "${NOVAWORK_WP_PATH:?Set NOVAWORK_WP_PATH in .dev.env (see .dev.env.example)}"
LANGS="$NOVAWORK_WP_PATH/wp-content/languages/plugins"
BACKUP="$ROOT/build/language-backup"
PO="$ROOT/build/i18n/novawork-ar.po"

wpcli() { php ${NOVAWORK_MYSQL_SOCKET:+-d mysqli.default_socket="$NOVAWORK_MYSQL_SOCKET"} "$(command -v wp)" --path="$NOVAWORK_WP_PATH" "$@"; }

case "${1:-}" in
	ar)
		[[ -f "$PO" ]] || { echo "No Arabic draft at build/i18n/novawork-ar.po." >&2; exit 3; }
		wpcli language core is-installed ar || { echo "Install WordPress's Arabic language pack on the dev site first: wp language core install ar" >&2; exit 3; }
		if [[ ! -f "$BACKUP/wplang" ]]; then
			mkdir -p "$BACKUP/files" "$LANGS"
			wpcli option get WPLANG > "$BACKUP/wplang" 2>/dev/null || true
			find "$LANGS" -maxdepth 1 -name 'novawork-ar*' -exec mv {} "$BACKUP/files/" \;
		fi
		TMP="$(mktemp -d)"
		# The .pot's references let make-json split the strings by script.
		msgmerge --quiet --no-fuzzy-matching -o "$TMP/novawork-ar.po" "$PO" "$ROOT/languages/novawork.pot"
		wpcli i18n make-mo "$TMP/novawork-ar.po" "$LANGS" >/dev/null
		wpcli i18n make-json "$TMP/novawork-ar.po" "$LANGS" --no-purge >/dev/null
		rm -r "$TMP"
		wpcli option update WPLANG ar >/dev/null
		;;
	off)
		if [[ -f "$BACKUP/wplang" ]]; then
			find "$LANGS" -maxdepth 1 -name 'novawork-ar*' -delete
			find "$BACKUP/files" -maxdepth 1 -type f -exec mv {} "$LANGS/" \;
			wpcli option update WPLANG "$(cat "$BACKUP/wplang")" >/dev/null
			rm -r "$BACKUP"
			[[ "${2:-}" == "--quiet" ]] || echo "The site was still in Arabic for the tests (an interrupted run): its language and translation files are back as they were."
		fi
		;;
	*)
		echo "Usage: bin/language.sh ar|off [--quiet]" >&2
		exit 2
		;;
esac
