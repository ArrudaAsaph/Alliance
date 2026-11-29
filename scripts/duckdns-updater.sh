#!/bin/sh
set -eu

apk add --no-cache curl

if [ -z "${DUCKDNS_TOKEN:-}" ]; then
	echo "Set DUCKDNS_TOKEN in .env to enable the DuckDNS updater" >&2
	exit 1
fi

update_dns() {
	response="$(curl --fail --silent --show-error "https://www.duckdns.org/update?domains=${DUCKDNS_SUBDOMAIN}&token=${DUCKDNS_TOKEN}&ip=")"
	if [ "$response" != "OK" ]; then
		echo "DuckDNS update failed" >&2
		return 1
	fi
	touch /tmp/duckdns-ready
}

update_dns

while true; do
	sleep 300
	update_dns
done
