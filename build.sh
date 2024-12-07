#!/bin/bash

# Default .env file path
ENV_FILE=${1:-"./.env"}

# Source the .env file
if [ -f $ENV_FILE ]; then
    source $ENV_FILE
else
    echo ".env file not found!"
    exit 1
fi

PROJECTS=(
    "AuthPortal"
    "ServiceEcole"
    "PortailTutoratAPI"
    "MudBlazorPortailDTI"
)

# Run each project in the background
for i in "${!PROJECTS[@]}"; do
    PROJECT="${PROJECTS[i]}"

    echo "Starting $PROJECT"
    (
        MINIO_ACCESS_KEY=$MINIO_ACCESS_KEY MINIO_SECRET_KEY=$MINIO_SECRET_KEY MINIO_URL=$MINIO_URL dotnet watch --project "./$PROJECT/$PROJECT.csproj" --launch-profile 'https' --quiet
    ) &
done

echo "Running PortailTutoratClient"
cd PortailTutoratClient && yarn dev & 
start http://localhost:3000

echo "Done starting all projects"

wait