import { expect } from 'chai';
import { mathEnforcer } from '../math-enforcer.js';

describe('Test mathEnforcer', function(){
    describe('addFive', function () {

        it('Should return correct result with a non-number parameter', function () {
            expect(mathEnforcer.addFive('hello')).to.be.undefined;
            expect(mathEnforcer.addFive([1,2,3])).to.be.undefined;
            expect(mathEnforcer.addFive({ name: 'Anna'})).to.be.undefined;
        });

        it('Should return correct result', function () {
            expect(mathEnforcer.addFive(5)).to.equal(10);
            expect(mathEnforcer.addFive(-5)).to.equal(0);
            expect(mathEnforcer.addFive(1.5)).to.closeTo(6.5, 0.01);
        });

    });
    
    describe('subtractTen', function () {
        it('Should return correct result with a non-number parameter', function () {
            expect(mathEnforcer.subtractTen('hello')).to.be.undefined;
            expect(mathEnforcer.subtractTen([1,2,3])).to.be.undefined;
            expect(mathEnforcer.subtractTen({ name: 'Anna'})).to.be.undefined;
        });

        it('Should return correct result', function () {
            expect(mathEnforcer.subtractTen(20)).to.equal(10);
            expect(mathEnforcer.subtractTen(-10)).to.equal(-20);
            expect(mathEnforcer.subtractTen(10.5)).to.closeTo(0.5, 0.01);
        });
    });

    describe('sum', function () {
        it('Should return correct result with a non-number parameter', function () {
            expect(mathEnforcer.sum('hello',1)).to.be.undefined;
            expect(mathEnforcer.sum(1,[1,2,3])).to.be.undefined;
            expect(mathEnforcer.sum({ name: 'Anna'},1)).to.be.undefined;
        });

        it('Should return correct result with a non-number parameter', function () {
            expect(mathEnforcer.sum(1,2)).to.equal(3);
            expect(mathEnforcer.sum(-10,5)).to.equal(-5);
            expect(mathEnforcer.sum(10.2,1.3)).to.closeTo(11.5, 0.01);
        });
    }); 
});