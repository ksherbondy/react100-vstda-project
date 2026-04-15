# Project: VSTDA


## Description

In this project, you are going to build a Todo App using React that allows users to enter their todo items and prioritize them based on their importance.

## VSTDA mockup

-   Title: Very Simple Todo App.
-   Subtitle: Track all of the things.
-   Two-column layout: left form to add a new todo, right panel to view todos.
-   The Add Todo form should have an input for the todo, a select for the priority, and a button to add the todo.

![VSTDA mock:](https://d10o33fm60zzm6.cloudfront.net/react100-img/vstda-mock-empty.png)

After you add a few items (with priorities set), the "View Todos" section should display the todo items, color-coded by priority. Each todo item should have a checkbox as a completion toggle and should have links for editing and deleting the todo item:

![mock-with-todo](https://d10o33fm60zzm6.cloudfront.net/react100-img/vstda-mock-with-todo-items.png)

When you click the edit link, the display for that todo item should be replaced with another form, also color-coded by priority. Both the "Description" and "Priority" fields should be editable:

![mock-edit-todo](https://d10o33fm60zzm6.cloudfront.net/react100-img/vstda-mock-edit-todo-item.png)

When editing a todo item in the View Todos section, the todo should be replaced with a form with pre-filled Description and Priority fields.

To complete this project, you will need to work with React's useState hook (`useState`) and apply the principle of composition.

## State

In React, components can hold **state**, which can be updated and cause the UI to re-render. For functional components, you manage state using the `useState` hook.

Here's an example:

```javascript
const [comment, setComment] = useState('Hello');

// Updating state correctly
setComment('Hello World');
```

In general, you initialize the state using useState inside the component, and whenever you want to update it, you call the state setter function (e.g., setComment). Review the documentation State and Lifecycle if you need more information.

Composing applications in React involves breaking up the user interface into small, reusable components. These components have a parent-child relationship, and data is passed (via props) from the parent component to its child components.

> REMEMBER: Do NOT modify state directly!

```javascript
comment = 'Hello World'; // Wrong

setComment('Hello World'); // Correct
```

## Start with a Wireframe (React)

Before you write any code, sketch the UI and translate it into a **component wireframe**. Identify the main regions of the page and name them as React components (e.g., `<Header />`, `<Sidebar />`, `<TodoList />`, `<TodoItem />`). Create a simple **component tree** that shows parent/child relationships, note where **state** should live, what **props** each child needs, and how **events** (clicks, form submits) flow upward. Look for opportunities to make pieces **reusable** (e.g., `<Button />`, `<Card />`, `<Modal />`). Keep this artifact with your repo (e.g., `/docs/wireframe.png` or a short section in `README.md`) so it guides your implementation throughout the project.

## 1\. Setup

1.  Open **Terminal** if you are on a Mac, **Git Bash** if you are on Windows.
2.  Clone the starter files from `https://github.com/cccareers/react100-vstda-project.git` and open the project in VS Code.
3.  Run `npm install` to install all the dependencies.
4.  The tests will confirm if you have completed the requirements. Type `npm test` and hit enter to run the tests. Then, write your code using the steps below. When you have written all the code to complete the project (based on the exit criteria) and the tests are passing, submit the assignment.

As you build this application, refer back to Thinking in React if you get stuck. You should follow a similar process to begin building this VSTDA.

## 2\. Plan the UI

Draw out the User Interface (UI) hierarchy. Think about patterns in the UI that repeat, and sections of the UI that show or hide. Also, start thinking about the User's Experience (UX). What will change when the user clicks on buttons/links?

## 3\. Wireframe your Application

Create a wireframe for your application structure using any tool or format you find effective. Check out [draw.io](https://learn.cccareers.org/mod/page/draw.io) for a good place to get started. Your wireframe should be a comprehensive breakdown of your React component structure. It should include which components will hold state and which components will be nested within each other. Oftentimes in React, we end up creating too many or too few components. Planning out the exact components you think you'll need will help make the development process smoother.

## 4\. Make a Static App

Build a static version of the app in React. At this point, it doesn't need to have all the styling or look pretty at all. But, it should have all the basic HTML structure. The key is to get it to the point where you have separate components that act as containers, forms, and items that repeat.

Consider using List groups from Bootstrap. List groups are a flexible and powerful component for displaying not only simple lists of elements, but complex ones with custom content.

## 5\. Make it Testable

Your app needs to be easily tested programmatically. In the real world, this is a best practice. It is common to setup automated tests to ensure that your app is always functioning as required, even after updates are made to your code.

Make sure you are using the correct elements and that they have these specific data-testid added. For the select element, make sure the options use 1, 2, 3 as values for the priority:

"Add New Todo" card / "I want to.." field:

```html
<textarea data-testid="create-todo-text" ...>
```

"Add New Todo" card / "How much of a priority is this?" field:

```html
 <select data-testid="create-todo-priority" ...>
  <option value="1" ...>
```

"View Todos" card / edit todo item link:

```html
<a data-testid="edit-todo" ...>
```

"View Todos" card / delete todo item link:

```html
<a data-testid="delete-todo" ...>
```

"View Todos" card / edit todo item form / "Description" field:

```html
<textarea data-testid="update-todo-text" ...>
```

"View Todos" card / edit todo item form / "Priority" field:

```html
<select data-testid="update-todo-priority" ...>
```

"View Todos" card / edit todo item form / "Save" button:

```html
<button data-testid="update-todo" ...>
```

> **PRO TIP:** Now would be a great time to commit your work to **git**. Create a new project on GitHub and push the code you have already written to your github account.

## 6\. Identify the Representation of the State

Consider how you will store/track whether a todo is currently being edited, so you will know when to show the edit form.

> _**Major Hint**_: it could contain something like:

```js
{
  test: 'Take out the trash',
  priority: 2
}
```

### AND / OR

```js
{
  editEnabled: true
}
```

## 7\. Where Should State Live?

Identify where (in which component) your state should live.

Remember to:

-   Identify every component that renders something based on that state.
-   Find a common owner component (a single component above all the components that need the state in the hierarchy).

## 8\. Add Custom Functions

Add your own custom functions to handle events:

-   Update the state when the submit button(s) are clicked.
-   Update the view to show the edit form when a link is clicked.
-   Update the state when the delete link is clicked.
-   Update the state when the completed box is checked.

## Exit Criteria

-   User should be able to add new todo items with some text and a priority.
-   User should be able to edit a todo.
-   User should be able to delete a todo.
-   User should be able to mark a todo as completed.
-   Should pass all provided test cases.

Submit a screenshot of your wireframe and your GitHub repository URL in the next course activities.

## Bonus

-   Add the ability to sort the todo list based on priority.
-   Connect your app to an online data source like [Atlas Stitch](https://docs.mongodb.com/stitch/) or [Firebase](https://firebase.google.com/).

Please commit your code to your GitHub and then deploy this website using [Vercel](https://vercel.com/).

