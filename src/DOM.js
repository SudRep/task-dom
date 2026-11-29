export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.append(element);
    }
}

export function generateTree(childrenCount, level) {
    function createNode(currentLevel) {
        const div = document.createElement('div');
        div.classList.add(`item_${currentLevel}`);

        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                const child = createNode(currentLevel + 1);
                div.append(child);
            }
        }

        return div;
    }
    return createNode(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);
    const secondLevelNodes = tree.querySelectorAll('.item_2');

    secondLevelNodes.forEach((oldNode) => {
        const section = document.createElement('section');
        section.className = oldNode.className;
        section.append(...oldNode.childNodes);
        oldNode.replaceWith(section);
    });
    return tree;
}
