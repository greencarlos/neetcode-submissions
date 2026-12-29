/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     * 
     * One traversal to find the length of the list
     * Create a new dummy listnode
     * Then iterate to each left and right node
     * 
     * Add them to the new list and return the list
     * 
     * Time O(n^2) & Space O(n)
     * 
     */
    reorderList(head) {
        if (!head) return
        const nodes = []
        let cur = head
        while(cur) {
            nodes.push(cur)
            cur = cur.next
        }
        let i = 0
        let j = nodes.length - 1

        while(i < j) {
            nodes[i].next = nodes[j]
            i++
            if (i >= j) break
            nodes[j].next = nodes[i]
            j--
        }
        nodes[i].next = null
    }
}
