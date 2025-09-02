#!/bin/bash
cd /home/kavia/workspace/code-generation/simple-notes-application-16336-16345/notes_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

