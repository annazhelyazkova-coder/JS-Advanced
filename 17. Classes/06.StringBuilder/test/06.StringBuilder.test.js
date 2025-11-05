import { expect } from "chai";
import { StringBuilder } from "./06.StringBuilder.js";

describe('StringBuilder', function () {
   let ref;
   
   beforeEach(() => {
        ref = new StringBuilder();
       });

   describe('Constructor', function() {
        it('initializes as empty string with no parameters', () => {
            expect(ref.toString()).to.equal('');
        });
        
        it('initializes to starting string', () => {
            ref = new StringBuilder('a');
            expect(ref.toString()).to.equal('a');
        });
        
        it('throws error for non-string values', () => {
            expect(() => new StringBuilder(1)).to.throw();
        });
    });

    describe('Append', function() {
        it('can append to empty storage', () => {
            ref.append('a');
            expect(ref.toString()).to.equal('a');
        });
        
        it('can ap[end to existing storage', () => {
            ref.append('a');
            ref.append('a');
            expect(ref.toString()).to.equal('aa');
        });  
    });    
});