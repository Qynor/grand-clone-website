import { defineStore } from "pinia"

export const useDefaultStore = defineStore('defaultStore', {
    state: () => ({
        isHamburger: false // menu for mobile
    }),
    actions: {
        toggleHamburger() {
            this.isHamburger = !this.isHamburger
        }
    }
}) 