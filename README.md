## JJ Brain wings

## Predefined data
1. add the admin in the admin 
2. idGen add the value 100

## URL
https://jjwingabackend.onrender.com

## Deployed - https://render.com/#
## Uptime Robot -
https://dashboard.uptimerobot.com/monitors/803428343

release NOTE:
* GMAIL_USER and GMAIL_APP_PASSWORD needs to add in env


## ReLook 
1. fcmTokens should be unique for update

## Student homework schedule
Admins can configure which weekdays receive automatically assigned homework:

- `GET /v1/api/admin/students/:studentId/homework-schedule` returns the schedule. If none has been configured, all weekdays are returned as disabled.
- `PATCH /v1/api/admin/students/:studentId/homework-schedule` creates or updates the schedule. Send one or more weekday fields (`sunday` through `saturday`) as booleans; omitted days default to `false` when first created.

Both endpoints require an authenticated admin. Students without a schedule do not receive automatically assigned homework. The assignment weekday is evaluated in the server's local timezone.

Admins can also control automatic assignment for all students they created:

- `GET /v1/api/admin/homework-configuration` returns `autoAssignHomework` (defaults to `true`).
- `PATCH /v1/api/admin/homework-configuration` accepts `{ "autoAssignHomework": false }` or `true`.

When an admin disables this setting, the cron skips all students created by that admin, even if their weekday schedule is enabled.

