/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    dict = {}

    for (let i = 0; i < nums.length; i++) {
        value = target - nums[i]
        if (dict[value] !== undefined) {
            return [dict[value], i]
        }
        dict[nums[i]] = i
    }
};
