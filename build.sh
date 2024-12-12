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

COMMON_ENV_VARIABLES="MINIO_ACCESS_KEY=$MINIO_ACCESS_KEY MINIO_SECRET_KEY=$MINIO_SECRET_KEY MINIO_URL=$MINIO_URL"

PROJECTS_ENV_VARIABLES=(
    "DB_URI=server=localhost;port=$DB_PORT;database=$AUTH_DB_NAME;user=$DB_USER;password=$DB_PASSWORD; "
    "DB_URI=server=localhost;port=$DB_PORT;database=$ECOLE_DB_NAME;user=$DB_USER;password=$DB_PASSWORD; "
    "DB_URI=server=localhost;port=$DB_PORT;database=$TUTORAT_DB_NAME;user=$DB_USER;password=$DB_PASSWORD; "
    "DB_URI=server=localhost;port=$DB_PORT;database=$DTI_DB_NAME;user=$DB_USER;password=$DB_PASSWORD; "
)

# Run each project in the background
for i in "${!PROJECTS[@]}"; do
    PROJECT="${PROJECTS[i]}"
    ENV_VARIABLES="${PROJECTS_ENV_VARIABLES[i]}"

    echo "Starting $PROJECT"
    (
        export $ENV_VARIABLES
        export $COMMON_ENV_VARIABLES
        dotnet watch --project "./$PROJECT/$PROJECT.csproj" --launch-profile 'https' --quiet
    ) &
done

echo "Running PortailTutoratClient"
cd PortailTutoratClient && yarn dev & 
start https://localhost:3000

echo "Done starting all projects"

wait