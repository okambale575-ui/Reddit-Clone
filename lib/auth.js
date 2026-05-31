export function saveUser(user) {

  localStorage.setItem(
    "reddit_user",
    JSON.stringify(user)
  );
}

export function getCurrentUser() {

  if (typeof window === "undefined") {
    return null;
  }

  const user =
    localStorage.getItem("reddit_user");

  if (!user) {
    return null;
  }

  return JSON.parse(user);
}

export function logoutUser() {

  localStorage.removeItem("reddit_user");
}