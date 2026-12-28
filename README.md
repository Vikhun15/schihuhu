# Schihu.hu

A web application built with React, TypeScript, React Compiler, and Vite.

Currently isn't available through the `schihu.hu` domain, working out the kinks, bear with us. In the mean time, feel free to create stuff.

## Prerequisites

- **Node.js** `20.19+` or `22.12+`
- **npm** (bundled with Node.js)

Verify your installed versions:

```bash
node -v
npm -v
```

## Running Locally

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd schihuhu
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in your browser**

   Navigate to [http://localhost:5173](http://localhost:5173) (if port `5173` is already in use, Vite will automatically pick the next available port and print the URL in your terminal).

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Vite development server with Hot Module Replacement (HMR). |
| `npm run build` | Type-checks with TypeScript and compiles the production bundle into `dist/`. |
| `npm run preview` | Serves the compiled `dist/` build locally to test the production output. |
| `npm run lint` | Runs ESLint across the project. |

## How to contribute

1. Create a new branch from main

   ```bash
   git checkout -b "<your-branch-name>"
   ```

2. You can work on this branch, pull, push, whatever you want. You can test it by running locally the above described way.

   If you are unfamiliar with git for any reason, here is a refresher:
      
      - Check which branch you are on with git status

      ```bash
      git status
      ```

      It should give back something like this (with the name of your branch instead of 'main'):

      ```text
      C:\Local_coding\schihuhu>git status
      On branch main
      ```
      ***It is VERY important that you do not push to the main branch directly***

      - You can add your files with git add. The dot at the end adds all the files.
      ```bash 
      git add .
      ```

      - Then you commit them. It basically wraps your files up into a package to be sent to git. YOu can name it whatever you want.

      ```bash
      git commit -m "<your commit title>"
      ```


      - When you are done, you can "push" your changes to your branch. You can also pull changes made by others on your branch.

      ```bash
      git push
      ``` 

      ```bash
      git pull
      ```

3. When you are done, you can create a pull request, by navigating to the github repo (where you are probably reading this already), searching for your own branch and clicking the "compare & pull request" button.

   ![Creating a Pull Request](/readme_assets/create_pull_request.png "Creating a Pull Request")
   
   Then you get to the above page, add a description, assign someone to review it (ig assign me now, Vikhun15, you can also join the reviewers if you want, just let us know what you are pushing) and press "Create pull request". Soon, your branch will be merged and your content will appear on the page itself. 



## Project Structure

```text
schihuhu/
├── public/              # Static assets served as-is
├── src/                 # Application source code
│   ├── assets/          # Imported images, icons, and styles
│   ├── App.tsx          # Root React component
│   └── main.tsx         # Application entry point
├── eslint.config.js     # ESLint configuration
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── tsconfig.json        # Base TypeScript configuration
└── vite.config.ts       # Vite and React Compiler configuration
```
