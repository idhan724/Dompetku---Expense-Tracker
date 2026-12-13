import React, { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  categoryColors,
  categoryIcons,
  createCustomCategory,
  type CategoryColorId,
  type CategoryIconId,
} from "@/lib/category";
import { cn } from "cn";
import { useCategoryStore } from "@/store/categoryStore";

function CustomCategoryButton() {
  const type = useCategoryStore((c) => c.types)
  const setActiveCategory = useCategoryStore((c) => c.setActiveCategory)
  const addCategory = useCategoryStore((c) => c.addCategory)
  const [customCategoryOpen, setCustomCategoryOpen] = useState(false);
  const [categoryIcon, setCategoryIcon] = useState<CategoryIconId>("briefcase");
  const [categoryColor, setCategoryColor] =
    useState<CategoryColorId>("primary");

  const handleAddCustomCategory = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const name = formData.get("name") as string;
    const icon = categoryIcons.find((i) => i.id === categoryIcon);
    const color = categoryColors.find((c) => c.id === categoryColor);

    if (!name || !color || !icon) return;

    const newCategory = createCustomCategory({
      label: name.replace(/^./, (char) => char.toUpperCase()),
      icon: icon.Icon,
      textColor: color.textColor,
      bgColor: color.bgColor,
      type,
    });

    addCategory(newCategory);

    setActiveCategory(newCategory.id);

    setCustomCategoryOpen(false);
  };
  return (
    <Dialog open={customCategoryOpen} onOpenChange={setCustomCategoryOpen}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="flex items-center justify-center gap-2 rounded-lg border-2 border-slate-200 bg-slate-50 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:border-slate-400 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            Custom
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleAddCustomCategory} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Add Custom Category</DialogTitle>
            <DialogDescription>
              Create a new custom category for your transactions.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name">Category Name</Label>
              <Input id="name" name="name" placeholder="Enter category name" />
            </Field>
            <Field>
              <label>Category Icon</label>
              <div className="grid grid-cols-3 gap-2">
                {categoryIcons.map((i) => {
                  const isSelected = categoryIcon === i.id;

                  return (
                    <Button
                      key={i.id}
                      type="button"
                      variant="outline"
                      onClick={() => setCategoryIcon(i.id)}
                      className={cn(
                        isSelected && "border-slate-700 border-3 scale-105",
                        `hover:bg-backgrond`,
                        "hover:scale-105",
                      )}
                    >
                      <i.Icon className="h-5 w-5" />
                    </Button>
                  );
                })}
              </div>
            </Field>
            <Field>
              <label>Category Color</label>
              <div className="grid grid-cols-3 gap-2">
                {categoryColors.map((c) => {
                  const isSelected = categoryColor === c.id;

                  return (
                    <Button
                      key={c.id}
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setCategoryColor(c.id);
                      }}
                      className={cn(
                        c.bgColor,
                        `hover:${c.bgColor} hover:scale-105`,
                        isSelected && "border-slate-900 border-3 scale-105",
                      )}
                    />
                  );
                })}
              </div>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Add Category</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default CustomCategoryButton;
