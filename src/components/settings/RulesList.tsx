
import React, { useState } from 'react';
import { 
  Card, 
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Textarea } from '@/components/ui/textarea';
import { Edit, Trash2, Plus, Check, X } from 'lucide-react';

interface Rule {
  id: string;
  name: string;
  description: string;
  condition: string;
  conditionValue: string;
  action: string;
  actionValue: string;
  active: boolean;
}

export const RulesList: React.FC = () => {
  const [rules, setRules] = useState<Rule[]>([
    {
      id: '1',
      name: 'Vacant Apartment Fee',
      description: 'Apartments vacant for more than 6 months pay 25% of community fees',
      condition: 'vacant-months',
      conditionValue: '6',
      action: 'fee-percent',
      actionValue: '25',
      active: true
    },
    {
      id: '2',
      name: 'Commercial Premium',
      description: 'Commercial units pay an extra 15% for maintenance',
      condition: 'unit-type',
      conditionValue: 'commercial',
      action: 'premium-percent',
      actionValue: '15',
      active: true
    }
  ]);
  
  const [currentRule, setCurrentRule] = useState<Rule | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const conditionTypes = [
    { value: 'vacant-months', label: 'Vacant for Months' },
    { value: 'unit-type', label: 'Unit Type' },
    { value: 'area-above', label: 'Area Above (sqm)' },
    { value: 'non-payment', label: 'Non-payment for Months' },
  ];
  
  const actionTypes = [
    { value: 'fee-percent', label: 'Pay % of Regular Fee' },
    { value: 'premium-percent', label: 'Pay Extra % Premium' },
    { value: 'fixed-amount', label: 'Pay Fixed Amount' },
    { value: 'distribute', label: 'Distribute to Other Units' },
  ];
  
  const handleAddRule = () => {
    setCurrentRule({
      id: Date.now().toString(),
      name: '',
      description: '',
      condition: 'vacant-months',
      conditionValue: '',
      action: 'fee-percent',
      actionValue: '',
      active: true
    });
    setIsDialogOpen(true);
  };
  
  const handleEditRule = (rule: Rule) => {
    setCurrentRule({ ...rule });
    setIsDialogOpen(true);
  };
  
  const handleDeleteRule = (id: string) => {
    setRules(rules.filter(rule => rule.id !== id));
  };
  
  const handleToggleActive = (id: string) => {
    setRules(rules.map(rule => 
      rule.id === id ? { ...rule, active: !rule.active } : rule
    ));
  };
  
  const handleSaveRule = () => {
    if (!currentRule) return;
    
    if (currentRule.id && rules.some(r => r.id === currentRule.id)) {
      // Edit existing rule
      setRules(rules.map(r => r.id === currentRule.id ? currentRule : r));
    } else {
      // Add new rule
      setRules([...rules, currentRule]);
    }
    
    setIsDialogOpen(false);
    setCurrentRule(null);
  };
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Special Rules</h3>
        <Button 
          className="bg-terracotta hover:bg-terracotta/90"
          onClick={handleAddRule}
        >
          <Plus className="h-4 w-4 mr-2" /> Add Rule
        </Button>
      </div>
      
      <div className="space-y-4">
        {rules.length === 0 ? (
          <p className="text-center py-8 text-muted-foreground">
            No special rules have been created yet
          </p>
        ) : (
          rules.map(rule => (
            <Card key={rule.id} className={!rule.active ? "opacity-70" : ""}>
              <CardHeader className="py-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {rule.name}
                      {!rule.active && <span className="text-xs bg-gray-200 px-2 py-0.5 rounded-full">Inactive</span>}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {rule.description}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handleToggleActive(rule.id)}
                      className={rule.active ? "text-red-500 hover:text-red-700" : "text-green-500 hover:text-green-700"}
                    >
                      {rule.active ? <X className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handleEditRule(rule)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-red-500 hover:text-red-700"
                      onClick={() => handleDeleteRule(rule.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="py-2">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">When: </span>
                    {conditionTypes.find(c => c.value === rule.condition)?.label} {rule.conditionValue}
                    {rule.condition === 'vacant-months' && ' months'}
                    {rule.condition === 'area-above' && ' sq m'}
                    {rule.condition === 'non-payment' && ' months'}
                  </div>
                  <div>
                    <span className="font-medium">Then: </span>
                    {actionTypes.find(a => a.value === rule.action)?.label} {rule.actionValue}
                    {rule.action.includes('percent') && '%'}
                    {rule.action === 'fixed-amount' && ' per month'}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>{currentRule?.id && rules.some(r => r.id === currentRule.id) ? 'Edit Rule' : 'Create Rule'}</DialogTitle>
            <DialogDescription>
              Create flexible rules for special charging situations
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Rule Name</Label>
              <Input 
                id="name" 
                value={currentRule?.name || ''} 
                onChange={(e) => setCurrentRule(curr => curr ? { ...curr, name: e.target.value } : null)} 
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea 
                id="description" 
                value={currentRule?.description || ''} 
                onChange={(e) => setCurrentRule(curr => curr ? { ...curr, description: e.target.value } : null)} 
              />
            </div>
            
            <div className="grid gap-2">
              <Label>When (Condition)</Label>
              <div className="flex gap-2">
                <Select 
                  value={currentRule?.condition} 
                  onValueChange={(val) => setCurrentRule(curr => curr ? { ...curr, condition: val } : null)}
                >
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    {conditionTypes.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Input 
                  value={currentRule?.conditionValue || ''} 
                  onChange={(e) => setCurrentRule(curr => curr ? { ...curr, conditionValue: e.target.value } : null)} 
                  placeholder={currentRule?.condition === 'unit-type' ? "commercial/residential" : "Value"}
                />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label>Then (Action)</Label>
              <div className="flex gap-2">
                <Select 
                  value={currentRule?.action} 
                  onValueChange={(val) => setCurrentRule(curr => curr ? { ...curr, action: val } : null)}
                >
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Select action" />
                  </SelectTrigger>
                  <SelectContent>
                    {actionTypes.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Input 
                  value={currentRule?.actionValue || ''} 
                  onChange={(e) => setCurrentRule(curr => curr ? { ...curr, actionValue: e.target.value } : null)} 
                  placeholder="Value" 
                />
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button 
              className="bg-terracotta hover:bg-terracotta/90" 
              onClick={handleSaveRule}
              disabled={!currentRule?.name || !currentRule?.conditionValue || !currentRule?.actionValue}
            >
              Save Rule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
