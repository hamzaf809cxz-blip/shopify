#!/bin/bash
for file in $(find templates -name "*.json"); do
  echo '{ "sections": {}, "order": [] }' > "$file"
done
echo "[]" > config/settings_schema.json
echo '{ "current": {} }' > config/settings_data.json
echo '{}' > locales/en.default.json
echo '{}' > locales/schema.json
