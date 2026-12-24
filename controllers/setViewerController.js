class SetViewerController extends SetBaseController {

    constructor() {
        super(false);

        this.#displayCustomSets();
    }

    #getUserSetInstance() {
        if (!this._userSets)
            this._userSets = new UserSets(UserHelper.getCurrentUserId());

        return this._userSets;
    }

    #displayCustomSets() {
        const tableBody = document.querySelector("#set-index > div > ul");

        this.#getUserSetInstance()
            .getSets()
            .forEach(setInstance => {
                const tableRow = document.createElement("li");
                tableRow.dataset.isCustoMSet = true;
                tableRow.classList = ["index-list-item set-list-item", "set-list-item"];

                const idCell = document.createElement("div");
                const idText = document.createElement("span");
                idText.classList = ["index-list-label"];
                idText.innerText = setInstance.getId();
                idCell.appendChild(idText);
                tableRow.appendChild(idCell);

                const nameCell = document.createElement("div");
                const setLink = document.createElement("a");
                setLink.href = `/custom_sets/${setInstance.getId()}`;
                setLink.innerText = setInstance.getLabel();
                nameCell.appendChild(setLink);
                tableRow.appendChild(nameCell);

                const shortNameCell = document.createElement("div");
                const idLink = document.createElement("a");
                idLink.href = `/posts?tags=custom_set:${setInstance.getId()}`;
                idLink.innerText = setInstance.getId();
                shortNameCell.appendChild(idLink);
                tableRow.appendChild(shortNameCell);

                const creatorCell = document.createElement("div");
                const authorLink = document.createElement("a");
                authorLink.href = `/users/${UserHelper.getCurrentUserId()}`;
                authorLink.innerText = UserHelper.getCurrentUserName();
                creatorCell.appendChild(authorLink);
                tableRow.appendChild(creatorCell);

                const postCountCell = document.createElement("div");
                postCountCell.classList = ["sl-posts", "index-list-number"];
                postCountCell.innerText = setInstance.getPosts().length;
                tableRow.appendChild(postCountCell);

                const createdOnCell = document.createElement("div");
                createdOnCell.classList = ["sl-dates", "sl-created", "index-list-muted"];
                const daysSinceCreation = Math.round((new Date().getTime() - setInstance.getCreationDate()) / (1000 * 3600 * 24));
                createdOnCell.innerText = `${daysSinceCreation} days ago`;
                tableRow.appendChild(createdOnCell);

                const updaedOnCell = document.createElement("div");
                updaedOnCell.classList = ["sl-dates", "sl-created", "index-list-muted"];
                const daysSinceLastChange = Math.round((new Date().getTime() - setInstance.getLastChangedDate()) / (1000 * 3600 * 24));
                updaedOnCell.innerText = `${daysSinceLastChange} days ago`;
                tableRow.appendChild(updaedOnCell);

                const StatusCell = document.createElement("div");
                const visibilityState = document.createElement("div");
                visibilityState.innerText = "Private / Offline";
                StatusCell.appendChild(visibilityState);
                const ownerState = document.createElement("div");
                ownerState.innerText = "Owner";
                StatusCell.appendChild(ownerState);
                tableRow.appendChild(StatusCell);

                tableBody.appendChild(tableRow);
            });
    }

}