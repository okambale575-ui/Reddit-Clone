export function addKarma(type) {

  switch(type) {

    case "POST":
      return 5;

    case "COMMENT":
      return 1;

    case "UPVOTE":
      return 2;

    case "DOWNVOTE":
      return -2;

    default:
      return 0;
  }
}