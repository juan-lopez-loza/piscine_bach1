#!/bin/bash


if [ -z "$1" ] || [ -z "$2" ]; then
    echo "Erreur : Veuillez fournir deux paramètres (nombre de tâches et numéro du jour)."
    exit 1
fi

TOTAL_TASKS=$1
DAY_NUMBER=$2

DAY_DIR_NAME=$(printf "day%02d" "$DAY_NUMBER")

mkdir -p "$DAY_DIR_NAME"

for ((i=1; i<=$TOTAL_TASKS; i++)); do
    TASK_NUMBER_FORMATTED=$(printf "%02d" "$i")

    TASK_DIR_PATH="$DAY_DIR_NAME/task$TASK_NUMBER_FORMATTED"

    mkdir -p "$TASK_DIR_PATH"
done
