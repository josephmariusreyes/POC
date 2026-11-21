## Goal
- Setup the folder structure for my todo app

## Todo

- Delete all the default component create by create react app we will start from scratch

- I want to use the feature based structuring of application
    - inside features folder create 2 features
        - user
        - todos 

- setup the component layout i created a layout folder under app/shared/layout
    - create 2 layout
        - PublicLayout
        - AppMainLayout

- setup these routes i have created a routes folder, use data mode for creating the routes

{domain}/user/login
{domain}/user/register
( these 2 routes will use PublicLayout )

{domain}/todo/list
{domain}/todo/details
( these 2 routes will use AppMainLayout )

    
## Note
- keep things simple this is just a very simple app i am trying to wrap my head around react

- create the components already just add the component name in the template for me to identify it

- end result will be the just the basic routes and components being able to load

## Completed

- Removed the Create React App starter components and related boilerplate files.
- Created feature folders for `user` and `todos`, each with its requested page components.
- Added `PublicLayout` and `AppMainLayout` under `src/app/shared/layout`.
- Added React Router data-mode routes for the requested user and todo URLs, with each route using its respective layout.
- Added simple navigation links and component names so the active layout and page are easy to identify.
